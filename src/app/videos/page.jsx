'use client';
import Container from '@/components/Container';
import Image from 'next/image';
import { useEffect, useState } from 'react';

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

const Press = () => {
    const [videoType, setVideoType] = useState('videos');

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
            <div className='mt-[74px]'>
                <div className='bg-[#333] py-2  text-[14px] text-[rgba(255,255,255,0.6)]'>
                    <Container>Videolar</Container>
                </div>
                <Container>
                    <div>
                        <iframe
                            className='w-full h-[600px] mt-10 mb-10'
                            src='https://www.youtube.com/embed/-MTxtt2CtHY'
                            title='YouTube video'
                            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                            allowFullScreen
                        ></iframe>
                    </div>

                    <div className='flex '>
                        <button
                            onClick={() => {
                                setVideoType('videos');
                            }}
                            className={`${
                                videoType === 'videos'
                                    ? 'bg-white border border-[#dcdcdc] border-b-0 rounded-t'
                                    : 'bg-transparent border-b border-b-[#dcdcdc]'
                            } w-full h-[50px] text-[20px]`}
                        >
                            VİDEOLAR
                        </button>
                        <button
                            onClick={() => {
                                setVideoType('videosTv');
                            }}
                            className={`${
                                videoType === 'videosTv'
                                    ? 'bg-white border border-[#dcdcdc] border-b-0 rounded-t'
                                    : 'bg-transparent border-b border-b-[#dcdcdc]'
                            } w-full h-[50px] text-[20px]`}
                        >
                            TV PROGRAMLARI
                        </button>
                    </div>

                    {videoType === 'videos' && (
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
                    )}
                    {videoType === 'videosTv' && (
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8'>
                            {data
                                .slice()
                                .reverse()
                                .map((item, index) => (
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
                    )}
                </Container>
            </div>
            {currentIndex !== null && (
                <div
                    className='fixed inset-0 z-999 bg-black/80 flex items-center justify-center p-4'
                    onClick={closeGallery}
                >
                    <div
                        className='relative w-[90vw] max-w-[900px] h-[60vh] md:h-[70vh]'
                        onClick={e => e.stopPropagation()}
                    >
                        <iframe
                            src={data[currentIndex].link}
                            className='w-full h-full rounded-md'
                            allow='autoplay; encrypted-media'
                        ></iframe>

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
};
export default Press;
