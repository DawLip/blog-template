import Link from 'next/link'

import Logo from '@/images/logo.svg'
import Icon from './Icon'

export default async function Header({}) {
  return (
    <div className="self-stretch bg-color-brand-secondary justify-center items-center h-16  md:h-24  px-4 py-2 md:py-4">
      <div className="flex-1 self-stretch justify-between items-center max-w-[1400px]">
        <Link href={'/'} className="h-full w-auto">
          <Logo className="h-full w-auto" />
        </Link>
        {/* <Icon name="hamburger_menu" size={32} className="outline-color-brand-white" /> */}
      </div>
    </div>
  )
}
