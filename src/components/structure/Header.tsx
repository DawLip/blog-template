import Link from 'next/link'

import Logo from '@/images/logo.svg'
import Icon from '../Icon'

export default async function Header({}) {
    const navLinks = [
        { href: '/', label: 'Start' },
        { href: '/biohaking', label: 'Biohaking' },
        { href: '/psychologia', label: 'Psychologia' },
        { href: '/zdrowie', label: 'Zdrowie' },
    ]
    return (
        <div className="self-stretch bg-brand-bg justify-center items-center h-16  md:h-24  px-4">
            <div className="flex-1 self-stretch justify-between items-center max-w-[1024px]">
                <Link href={'/'} className="h-full w-auto md:py-4">
                    <Icon name="logo" className="h-full w-auto" />
                </Link>
                <nav className='self-stretch flex flex-row justify-center items-center'>
                    <ul className='flex flex-row self-stretch'>
                        {navLinks.map((item) => (
                            <NavItems key={item.href} {...item} />
                        ))}
                    </ul>
                </nav>
                {/* <Icon name="hamburger_menu" size={32} className="outline-color-brand-white" /> */}
            </div>
        </div>
    )
}
const NavItems = ({ href, label }: { href: string; label: string }) => {
    return (
        <li className="flex text-white flex-1 hover:bg-brand-secondary items-center text-xl font-bold">
            <Link href={href} className='flex self-stretch items-center px-8 '>{label}</Link>
        </li>
    )
}
