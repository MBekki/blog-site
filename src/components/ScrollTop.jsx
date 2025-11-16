'use client';

import { useEffect, useState } from 'react';
import { FaAngleUp } from 'react-icons/fa';

export default function ScrollTopBtn() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handler = () => {
            setShow(window.scrollY > 300);
        };
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <>
            {show && (
                <button
                    onClick={scrollTop}
                    className='
                    fixed bottom-6 right-6 z-50 
                    bg-black text-white p-3 rounded 
                    shadow-md transition-all duration-300 
                    hover:bg-gray-800
                    w-10 h-10 flex items-center justify-center
                    cursor-pointer
                '
                >
                    <FaAngleUp size={27} />
                </button>
            )}
        </>
    );
}
