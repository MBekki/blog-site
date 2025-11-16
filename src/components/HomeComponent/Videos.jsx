'use client';

import { useEffect, useState } from 'react';
import Container from '../Container';
import Image from 'next/image';
import Link from 'next/link';

const data = [
    {
        title: 'Sivas Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        img: 'https://firuzbaglikaya.com/Assets/img/videolar/trt-haber-balikesir-kahvalti.png',
        link: 'https://www.facebook.com/plugins/video.php?height=316&href=https%3A%2F%2Fwww.facebook.com%2Ftursaborgtr%2Fvideos%2F546953890169245%2F&show_text=false&width=560&t=0',
    },
    {
        title: 'Kastamonu Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        img: 'https://firuzbaglikaya.com/Assets/img/videolar/haberturk-fb.jpg',
        link: 'https://www.facebook.com/plugins/video.php?height=316&href=https%3A%2F%2Fwww.facebook.com%2Ftursaborgtr%2Fvideos%2F546953890169245%2F&show_text=false&width=560&t=0',
    },
    {
        title: 'Safranbolu Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        img: 'https://firuzbaglikaya.com/Assets/img/videolar/cnn-haber.jpg',
        link: 'https://www.facebook.com/plugins/video.php?height=316&href=https%3A%2F%2Fwww.facebook.com%2Ftursaborgtr%2Fvideos%2F546953890169245%2F&show_text=false&width=560&t=0',
    },
    {
        title: 'Bartın Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        img: 'https://firuzbaglikaya.com/Assets/img/videolar/haber-global-fb.jpg',
        link: 'https://www.facebook.com/plugins/video.php?height=316&href=https%3A%2F%2Fwww.facebook.com%2Ftursaborgtr%2Fvideos%2F546953890169245%2F&show_text=false&width=560&t=0',
    },
    {
        title: 'Zonguldak Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        img: 'https://firuzbaglikaya.com/Assets/img/videolar/fibabanka-bloombeg-ht.jpg',
        link: 'https://www.facebook.com/plugins/video.php?height=316&href=https%3A%2F%2Fwww.facebook.com%2Ftursaborgtr%2Fvideos%2F546953890169245%2F&show_text=false&width=560&t=0',
    },
    {
        title: 'TÜRSAB Heyetimizle Beraber Gelibolu Kaymakamı Bekir Abacı’yı Ziyaret Ettik',
        img: 'https://firuzbaglikaya.com/Assets/img/videolar/fibabanka-tatil-kredisi-ntv.jpg',
        link: 'https://www.facebook.com/plugins/video.php?height=316&href=https%3A%2F%2Fwww.facebook.com%2Ftursaborgtr%2Fvideos%2F546953890169245%2F&show_text=false&width=560&t=0',
    },
];

export default function VideoGallery() {
    const [currentIndex, setCurrentIndex] = useState(null);

    const openGallery = index => setCurrentIndex(index);
    const closeGallery = () => setCurrentIndex(null);

    useEffect(() => {
        document.body.style.overflow =
            currentIndex !== null ? 'hidden' : 'auto';
        return () => (document.body.style.overflow = 'auto');
    }, [currentIndex]);

    return (
        <>
            <Container>
                <div className='text-center text-[30px] font-light'>
                    VİDEOLAR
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
                                    alt='video thumb'
                                    className='object-cover rounded-t-md transition-transform duration-300 group-hover:scale-110'
                                />

                                {/* Overlay */}
                                <div className='absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300' />

                                {/* Play Icon */}
                                <div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300'>
                                    <svg
                                        xmlns='http://www.w3.org/2000/svg'
                                        fill='white'
                                        viewBox='0 0 24 24'
                                        className='w-14 h-14'
                                    >
                                        <path d='M8 5v14l11-7z' />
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
                        href='/gallery'
                        className='bg-[#4555a5] hover:bg-[#233175] transition-all md:text-[18px] py-1.5 px-2 md:px-7 rounded text-white mt-8 font-medium text-center'
                    >
                        TÜM VİDEOLAR İÇİN TIKLAYIN
                    </Link>
                </div>
            </Container>

            {currentIndex !== null && (
                <div
                    className='fixed inset-0 z-999 bg-black/80 flex items-center justify-center p-4'
                    onClick={closeGallery}
                >
                    {/* STOP click bubbling */}
                    <div
                        className='relative w-[90vw] max-w-[900px] h-[60vh] md:h-[70vh]'
                        onClick={e => e.stopPropagation()}
                    >
                        <iframe
                            src={data[currentIndex].link}
                            className='w-full h-full rounded-md'
                            allow='autoplay; encrypted-media'
                        ></iframe>

                        {/* Close btn */}
                        <button
                            onClick={closeGallery}
                            className='absolute -top-10 right-0 text-white text-4xl'
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
