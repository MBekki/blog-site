'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Logo from '@/assets/images/logo.png';
import LogoDark from '@/assets/images/logo_dark.png';
import { links } from './helper';
import Link from 'next/link';
import Container from '../Container';
import Image from 'next/image';
import { IoMenu, IoClose } from 'react-icons/io5';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const isHome = pathname === '/';
    const isScrolled = isHome ? scrolled : true; // 🔥 MAGIC LINE

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handler);

        return () => window.removeEventListener('scroll', handler);
    }, []);

    return (
        <>
            <div
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
                ${
                    isScrolled
                        ? 'bg-white shadow-sm text-black'
                        : 'bg-transparent lg:text-white'
                }
            `}
            >
                <Container>
                    <div className='flex justify-between items-center py-4 h-[74px]'>
                        <Link href={'/'}>
                            <Image
                                src={isScrolled ? LogoDark : Logo}
                                width={200}
                                alt='Logo'
                                className='transition-all duration-300 hidden lg:block'
                            />

                            <Image
                                src={LogoDark}
                                width={200}
                                alt='Logo'
                                className='transition-all duration-300 lg:hidden'
                            />
                        </Link>

                        <div className='hidden md:flex items-center gap-4 lg:gap-6 text-[15px]'>
                            {links.map((link, index) => (
                                <Link key={index} href={link.path}>
                                    {link.tilte}
                                </Link>
                            ))}
                        </div>

                        <button
                            className='md:hidden cursor-pointer'
                            onClick={() => setOpen(true)}
                        >
                            <IoMenu size={28} />
                        </button>
                    </div>
                </Container>
            </div>

            {open && (
                <div
                    className='fixed inset-0 bg-black/40 z-40 md:hidden'
                    onClick={() => setOpen(false)}
                ></div>
            )}

            <div
                className={`
                fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 
                transform transition-transform duration-300
                ${open ? 'translate-x-0' : '-translate-x-full'}
            `}
            >
                <div className='flex justify-between items-center p-4 border-b'>
                    <div></div>
                    <button onClick={() => setOpen(false)}>
                        <IoClose size={28} />
                    </button>
                </div>

                <div className='flex flex-col gap-4 p-4'>
                    {links.map((link, index) => (
                        <Link
                            key={index}
                            href={link.path}
                            onClick={() => setOpen(false)}
                            className='text-lg'
                        >
                            {link.tilte}
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
