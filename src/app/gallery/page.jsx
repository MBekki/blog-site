'use client';
import { useEffect, useState } from 'react';
import Container from '@/components/Container';
import Image from 'next/image';

const data = [
    {
        img: 'https://firuzbaglikaya.com/Assets/img/galeri/fb-07.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/galeri/fb-02.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/galeri/fb-03.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/galeri/fb-04.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/galeri/fb-05.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/galeri/fb-06.jpg',
    },
];

const Gallery = () => {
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
            <div className='mt-[74px]'>
                <div>
                    <img
                        src='https://firuzbaglikaya.com/Assets/Files/galeri.jpg'
                        alt=''
                    />
                </div>
                <div className='bg-[#333] py-2  text-[14px] text-[rgba(255,255,255,0.6)]'>
                    <Container>GALERİ</Container>
                </div>
                <Container>
                    <div className='text-center text-[30px] mt-10 font-light'>
                        GALERİ
                    </div>
                    <hr className='my-4 border-[#dcdcdc]' />
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8'>
                        {data.map((item, index) => (
                            <div
                                key={index}
                                className='bg-white shadow-md  overflow-hidden'
                            >
                                <div
                                    className='relative w-full h-[200px] group cursor-pointer overflow-hidden'
                                    onClick={() => openGallery(index)}
                                >
                                    <div
                                        style={{
                                            backgroundImage: `url(${item.img})`,
                                            backgroundPosition: 'center',
                                            backgroundSize: 'cover',
                                            backgroundRepeat: 'no-repeat',
                                        }}
                                        className='h-full'
                                    ></div>

                                    {/* gradient overlay */}
                                    <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300' />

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
                            </div>
                        ))}
                    </div>
                </Container>
            </div>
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
};
export default Gallery;
