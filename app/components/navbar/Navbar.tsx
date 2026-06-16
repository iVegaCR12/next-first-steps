import About from '../../(general)/about/page';
import Pricing from '../../(general)/pricing/page';
import Contact from '../../(general)/contact/page';
import Link from 'next/link';
import { HomeIcon } from '@primer/octicons-react';
import { ActiveLink } from '../active-link/ActiveLink';


const navItems = [

  { path: 'About', text: '/about' },
  { path: 'Pricing', text: '/pricing' },
  { path: 'Contact', text: '/contact' },
];

export const Navbar= () => {
  return (
    <nav className="flex bg-amber-700 bg-opacity-30 m-2 p-2 rounded">
      
    <Link href={'/'} className='flex items-center gap-2'>
    <HomeIcon/>
    <span>Home</span>
    </Link>

    <div className='flex flex-1'></div>

    {navItems.map(navItem => (
      <ActiveLink key={navItem.path} path={navItem.text} text={navItem.path}/>
    ))}
    </nav>
  )
}