const fs = require('node:fs')
const path = require('node:path')
const work = path.resolve(__dirname,'../node_modules/.tmp')
fs.mkdirSync(work,{recursive:true})
const cache = path.resolve(__dirname, '../node_modules/.project-tools')
for (const [key,folder] of Object.entries({NSIS:'nsis-3.0.4.1', NSIS_RESOURCES:'nsis-resources-3.4.1'})) {
  const dir = path.join(cache,folder)
  if (!fs.existsSync(dir)) continue
  const match = fs.readdirSync(dir,{withFileTypes:true}).find(f=>f.isDirectory() && f.name.startsWith(folder+'-'))
  if (match) process.env['ELECTRON_BUILDER_'+key+'_DIR'] ||= path.join(dir,match.name)
}
const { build, Platform, Arch } = require('electron-builder')
const root = path.resolve(__dirname, '..')
const app = path.join(root, 'apps/electron')
const config = require('js-yaml').load(fs.readFileSync(path.join(app, 'electron-builder.yml'), 'utf8'))
const pkg = require(path.join(app, 'package.json'))
const output = path.join(app, 'release')
const stage = fs.mkdtempSync(path.join(work, 'multiagent-win-'))
function copy(from, to) {
  fs.cpSync(from, path.join(stage, to), { recursive: true, dereference: true })
}
async function pack() {
  // Stage only bundled code and explicitly selected runtime dependencies.
  const {name, version, main, description, author, license, type} = pkg
  fs.writeFileSync(path.join(stage, 'package.json'), JSON.stringify({name, version, main, description, author, license, type}))
  for (const item of ['dist', 'resources/icon.ico', 'resources/scripts', 'resources/bin']) {
    copy(path.join(app, item), item)
  }
  for (const item of config.files.filter(f => f.startsWith('packages/shared/'))) copy(path.join(root,item), item)
  copy(path.join(root,'packages/pi-agent-server/dist/index.js'), 'resources/pi-agent-server/index.js')
  const modules = path.join(root,'node_modules')
  const sources = {
    'node_modules/@anthropic-ai/claude-agent-sdk-binary': path.join(modules,'@anthropic-ai/claude-agent-sdk-win32-x64'),
    'vendor/bun/bun.exe': process.env.BUILD_BUN
  }
  config.win.extraResources = config.win.extraResources.flatMap(entry => {
    const from = sources[entry.from] || path.resolve(entry.from.startsWith('node_modules/') ? root : app, entry.from)
    if (entry.from === 'resources/bin/win32-x64' && !fs.existsSync(from)) return []
    fs.accessSync(from)
    return [{...entry, from}]
  })
  config.directories.output = path.join(stage,'out')
  config.electronDist = path.join(modules, 'electron/dist')
  config.win.signAndEditExecutable = false
  config.afterPack = async ({appOutDir}) => {
    const r = require('resedit')
    const file = path.join(appOutDir, config.productName + '.exe')
    const exe = r.NtExecutable.from(fs.readFileSync(file), {ignoreCert:true})
    const res = r.NtExecutableResource.from(exe)
    const icon = r.Data.IconFile.from(fs.readFileSync(path.join(app,'resources/icon.ico')))
    r.Resource.IconGroupEntry.replaceIconsForResource(res.entries,1,1033,icon.icons.map(i=>i.data))
    const info = r.Resource.VersionInfo.fromEntries(res.entries)[0]
    info.setFileVersion(version + '.0')
    info.setProductVersion(version + '.0')
    info.setStringValues({lang:1033,codepage:1200},{ProductName:config.productName,FileDescription:description,CompanyName:author.name,OriginalFilename:path.basename(file),InternalName:config.productName})
    info.outputToResourceEntries(res.entries)
    res.outputResource(exe)
    fs.writeFileSync(file,Buffer.from(exe.generate()))
  }
  config.npmRebuild = false
  config.portable = { requestExecutionLevel: "admin" }
  config.win.artifactName = 'MultiAgent-Portable-Admin-${version}-${arch}.${ext}'
  await build({projectDir:stage, config, targets:Platform.WINDOWS.createTarget(['portable'],Arch.x64), publish:'never'})
  const filename = 'MultiAgent-Portable-Admin-' + version + '-x64.exe'
  const built = path.join(config.directories.output,filename)
  if (fs.statSync(built).size < 50_000_000) throw new Error('Incomplete EXE')
  fs.mkdirSync(output, {recursive:true})
  const target = path.join(output, filename)
  fs.copyFileSync(built, target)
  // Low-integrity executables can fail during Chromium initialization on Windows.
  const runtime = path.join(output, 'runtime')
  fs.mkdirSync(runtime, { recursive: true })
  const { execFileSync } = require('node:child_process')
  const icacls = path.join(process.env.SystemRoot, 'System32', 'icacls.exe')
  execFileSync(icacls, [target, '/setintegritylevel', 'M'])
  execFileSync(icacls, [runtime, '/setintegritylevel', '(OI)(CI)M'])
  console.log('Portable EXE:', path.join(output,filename))
}
pack().catch(error => { console.error(error); process.on("exit", () => { process.exitCode = 1 }) }).finally(() => {
  if (path.dirname(stage) === path.resolve(work) && path.basename(stage).startsWith('multiagent-win-')) fs.rmSync(stage,{recursive:true,force:true})
})
