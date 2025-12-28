import React, { JSX } from 'react'
import Logo from './icons/logo'

type IconProps = {
  name: string
  size?: number
  color?: string
  className?: string
}

const icons: Record<string, JSX.Element> = {
  hamburger_menu: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M5.3335 9.33398H9.3335M26.6668 9.33398H14.6668M26.6668 22.6673H22.6668M5.3335 22.6673H17.3335M5.3335 16.0007H26.6668"
        stroke="#EAE8FE"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  logo: <Logo />,
}

const Icon: React.FC<IconProps> = ({ name, size = 24, color = 'currentColor', className }) => {
  const icon = icons[name]

  if (!icon) return null

  return React.cloneElement(icon, {
    width: size,
    height: size,
    style: { color },
    className,
  })
}

export default Icon
