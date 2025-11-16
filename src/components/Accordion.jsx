'use client';

import { useState } from 'react';
import { IoChevronDown } from 'react-icons/io5';

export default function Accordion({ items }) {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = i => {
        setOpenIndex(openIndex === i ? null : i);
    };

    return (
        <div className='space-y-3'>
            {items.map((item, i) => (
                <div
                    key={i}
                    className='border border-[#dcdcdc] overflow-hidden'
                >
                    <button
                        onClick={() => toggle(i)}
                        className='w-full flex gap-4 items-center p-4 text-left bg-white hover:bg-gray-50 transition cursor-pointer border-b border-[#dcdcdc]'
                    >
                        <IoChevronDown
                            size={22}
                            className={`transition-transform duration-300 ${
                                openIndex === i ? 'rotate-180' : ''
                            }`}
                        />
                        <span className='font-semibold'>{item.title}</span>
                    </button>

                    <div
                        className={`
        overflow-hidden bg-white transition-all duration-300 ease-in-out 
        ${openIndex === i ? 'max-h-[500px]' : 'max-h-0'}
    `}
                    >
                        <div className='p-4'>
                            <p className='text-gray-700 whitespace-pre-line'>
                                {item.content}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
