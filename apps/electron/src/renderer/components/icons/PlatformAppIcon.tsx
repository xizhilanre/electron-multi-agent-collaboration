import platformLogo from "@/assets/platform_mark.svg"

interface PlatformAppIconProps {
  className?: string
  size?: number
}

/**
 * PlatformAppIcon - Displays the platform logo (colorful "C" icon)
 */
export function PlatformAppIcon({ className, size = 64 }: PlatformAppIconProps) {
  return (
    <img
      src={platformLogo}
      alt="多智能体协同通信平台"
      width={size}
      height={size}
      className={className}
    />
  )
}
