export type RecentDirScenario = 'none' | 'few' | 'many'

const RECENT_DIR_SCENARIO_DATA: Record<RecentDirScenario, string[]> = {
  none: [],
  few: [
    '/Users/demo/projects/multi-agent',
    '/Users/demo/projects/multi-agent/apps/electron',
    '/Users/demo/projects/multi-agent/packages/shared',
  ],
  many: [
    '/Users/demo/projects/multi-agent',
    '/Users/demo/projects/multi-agent/apps/electron',
    '/Users/demo/projects/multi-agent/apps/viewer',
    '/Users/demo/projects/multi-agent/apps/cli',
    '/Users/demo/projects/multi-agent/packages/shared',
    '/Users/demo/projects/multi-agent/packages/server-core',
    '/Users/demo/projects/multi-agent/packages/pi-agent-server',
    '/Users/demo/projects/multi-agent/packages/ui',
    '/Users/demo/projects/multi-agent/scripts',
  ],
}

/** Return a copy of the fixture list for the selected scenario. */
export function getRecentDirsForScenario(scenario: RecentDirScenario): string[] {
  return [...RECENT_DIR_SCENARIO_DATA[scenario]]
}
