'use client';
import React from 'react';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import { Pagination } from 'swiper/modules';

const data = [
    {
        img: 'https://firuzbaglikaya.com/Assets/img/slider/01.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/slider/02.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/slider/03.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/slider/07.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/slider/05.jpg',
    },
    {
        img: 'https://firuzbaglikaya.com/Assets/img/slider/06.jpg',
    },
];

const Banner = () => {
    return (
        <div className='h-full mt-[74px] lg:mt-0'>
            <Swiper
                pagination={true}
                modules={[Pagination, Autoplay]}
                className='mySwiper '
                loop
                autoplay={{
                    delay: 4000,
                    disableOnInteraction: false,
                }}
            >
                {data.map((item, index) => (
                    <SwiperSlide key={index + 1}>
                        <img src={item.img} className='w-full ' alt='' />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};
export default Banner;
