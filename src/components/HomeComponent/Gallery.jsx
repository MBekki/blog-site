'use client';

import { useEffect, useState } from 'react';
import Container from '../Container';
import Image from 'next/image';
import Link from 'next/link';

const data = [
    {
        title: "2 Mart 2020 Ankara STK'lar Ortak Basın Açıklaması",
        img: 'https://firuzbaglikaya.com/Assets/Files/88183230_2755964304489755_7009208720936665088_o.jpg',
    },
    {
        title: '19 Şubat 2020 HORECA Fair Fuarı',
        img: 'https://firuzbaglikaya.com/Assets/Files/86757886_2730788617007324_2092878885497602048_o.jpg',
    },
    {
        title: '18 Şubat 2020 DISCONTI Basın Lansmanı',
        img: 'https://firuzbaglikaya.com/Assets/Files/86726338_2728828337203352_4444591960748982272_o.jpg',
    },
    {
        title: '4 Şubat 2020 TÜRSAB Yönetim Kurulu ve BTK Başkanları Toplantısı',
        img: 'https://firuzbaglikaya.com/Assets/Files/84259250_2699805966772256_8737481016563728384_o.jpg',
    },
    {
        title: '23 Ocak 2020 Çanakkale Valisi Orhan Tavlı TÜRSAB Ziyareti',
        img: 'https://firuzbaglikaya.com/Assets/Files/84259250_2699805966772256_8737481016563728384_o.jpg',
    },
    {
        title: '22 Ocak 2020 ACE of M.I.C.E. Exhibition by Turkish Aİrlines',
        img: 'https://firuzbaglikaya.com/Assets/Files/83070566_2673579822728204_6728868470290644992_o.jpg',
    },
];

export default function GallerySection() {
    const [currentIndex, setCurrentIndex] = useState(null);

    const openGallery = index => {
        setCurrentIndex(index);
    };

    const closeGallery = () => {
        setCurrentIndex(null);
    };

    const nextImage = () => {
        if (currentIndex === null) return;
        setCurrentIndex(prev => ((prev ?? 0) + 1) % data.length);
    };

    const prevImage = () => {
        if (currentIndex === null) return;
        setCurrentIndex(prev =>
            prev === 0 ? data.length - 1 : (prev ?? 0) - 1
        );
    };

    useEffect(() => {
        if (currentIndex !== null) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }

        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [currentIndex]);

    return (
        <>
            <Container>
                <div className='text-center text-[30px] font-light'>
                    GALERİLER
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8'>
                    {data.map((item, index) => (
                        <div
                            key={index}
                            className='bg-white shadow-md rounded-md overflow-hidden'
                        >
                            <div
                                className='relative w-full h-[200px] group cursor-pointer overflow-hidden'
                                onClick={() => openGallery(index)}
                            >
                                <Image
                                    src={item.img}
                                    fill
                                    alt='image'
                                    className='object-cover rounded-t-md transition-transform duration-300 group-hover:scale-110'
                                />

                                {/* gradient overlay */}
                                <div className='absolute inset-0 bg-linear-to-t from-white/70 via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />

                                {/* search icon */}
                                <div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                                    <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        fill='none'
                                        viewBox='0 0 24 24'
                                        strokeWidth={2}
                                        stroke='white'
                                        className='w-10 h-10'
                                    >
                                        <path
                                            strokeLinecap='round'
                                            strokeLinejoin='round'
                                            d='M21 21l-4.35-4.35m1.6-5.15a6.75 6.75 0 11-13.5 0 6.75 6.75 0 0113.5 0z'
                                        />
                                    </svg>
                                </div>
                            </div>

                            <div className='text-center text-[14px] p-4 pb-10'>
                                {item.title}
                            </div>
                        </div>
                    ))}
                </div>

                <div className='flex justify-center'>
                    <Link
                        href={'/gallery'}
                        className='bg-[#4555a5] hover:bg-[#233175] transition-all md:text-[18px] py-1.5 px-2 md:px-7 rounded text-white mt-8 font-medium text-center'
                    >
                        TÜM GALERİLER İÇİN TIKLAYIN
                    </Link>
                </div>
            </Container>

            {/* FULLSCREEN GALLERY */}
            {currentIndex !== null && (
                <div
                    className='fixed inset-0 z-999 bg-black/80 flex items-center justify-center'
                    onClick={closeGallery} // CLOSE ON BACKGROUND CLICK
                >
                    {/* stop closing when clicking the image container */}
                    <div
                        className='relative w-[80vw] h-[80vh]'
                        onClick={e => e.stopPropagation()}
                    >
                        <Image
                            src={data[currentIndex].img}
                            alt='full'
                            fill
                            className='object-contain'
                        />
                    </div>

                    {/* Close Btn */}
                    <button
                        onClick={closeGallery}
                        className='absolute top-5 right-5 text-white text-4xl cursor-pointer'
                    >
                        ×
                    </button>

                    {/* Prev Btn */}
                    <button
                        onClick={e => {
                            e.stopPropagation();
                            prevImage();
                        }}
                        className='absolute left-1 md:left-5 text-white text-5xl px-3 select-none cursor-pointer'
                    >
                        ‹
                    </button>

                    {/* Next Btn */}
                    <button
                        onClick={e => {
                            e.stopPropagation();
                            nextImage();
                        }}
                        className='absolute right-1 md:right-5 text-white text-5xl px-3 select-none cursor-pointer'
                    >
                        ›
                    </button>
                </div>
            )}
        </>
    );
}
