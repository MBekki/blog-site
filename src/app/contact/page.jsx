import Container from '@/components/Container';

const FAQ = () => {
    return (
        <div className='mt-[74px]'>
            <iframe
                src='https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d759.8942348839604!2d71.26183132858151!3d40.37390409820797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sru!2s!4v1763292895060!5m2!1sru!2s'
                width='100%'
                height='450'
                loading='lazy'
                referrerPolicy='no-referrer-when-downgrade'
            ></iframe>
            <div className='bg-[#333] py-2  text-[14px] text-[rgba(255,255,255,0.6)]'>
                <Container>İletişim</Container>
            </div>
            <Container>
                <Container>
                    <div className='mt-10'>
                        <div className='text-[27px] font-light'>
                            İletişim Bilgilerimiz
                        </div>
                        <div className='flex flex-col gap-1 text-[14px] mt-6'>
                            <div className='flex gap-1 '>
                                <div className='font-semibold'>Adres:</div>
                                <div className='text-[#565a5c] w-full md:w-[40%]'>
                                    TÜRKİYE SEYAHAT ACENTALARI BİRLİĞİ Dikilitaş
                                    Mah. Aşık Kerem Sok. No:40 Fulya 34349
                                    Beşiktaş/İstanbul
                                </div>
                            </div>
                            <div className='flex gap-1 '>
                                <div className='font-semibold'>Telefon: </div>
                                <div className='text-[#565a5c]'>
                                    444 45 50 - (0212) 259 84 04
                                </div>
                            </div>
                            <div className='flex gap-1 '>
                                <div className='font-semibold'>E-Mail:</div>
                                <div className='text-[#565a5c]'>
                                    firuz.baglikaya@tursab.org.tr
                                </div>
                            </div>
                        </div>

                        <div className='flex gap-1 mt-6'>
                            <div className='font-semibold'>Web Site:</div>
                            <div className='text-[#00abc4]'>
                                https://www.firuzbaglikaya.com
                            </div>
                        </div>
                    </div>
                    <div className='mt-10 grid grid-cols-12'>
                        <div className='col-span-7'>
                            <div className='text-[27px] font-light'>
                                İletişim Formu
                            </div>
                            <form action=''>
                                <div className='flex flex-col'>
                                    <label htmlFor='fullname '>
                                        Adınız / Soyadınız*
                                    </label>
                                    <input
                                        type='text'
                                        name='fullname'
                                        id='fullname'
                                        className='bg-white border border-[#dcdcdc] h-10 px-3 mt-2 mb-4'
                                    />
                                </div>
                                <div className='flex flex-col'>
                                    <label htmlFor='email'>
                                        E-Posta Adresiniz*
                                    </label>
                                    <input
                                        type='text'
                                        name='email'
                                        id='email'
                                        className='bg-white border border-[#dcdcdc] h-10 px-3 mt-2 mb-4'
                                    />
                                </div>
                                <div className='flex flex-col'>
                                    <label htmlFor='phone'>
                                        Telefon Numaranız
                                    </label>
                                    <input
                                        type='text'
                                        name='phone'
                                        id='phone'
                                        className='bg-white border border-[#dcdcdc] h-10 px-3 mt-2 mb-4'
                                    />
                                </div>
                                <div className='flex flex-col'>
                                    <label htmlFor='phone'>
                                        Telefon Numaranız
                                    </label>
                                    <textarea
                                        name='phone'
                                        id='phone'
                                        className='bg-white border border-[#dcdcdc] h-[200px] px-3 mt-2 mb-4 pt-1'
                                    ></textarea>
                                </div>
                                <div className='flex justify-end'>
                                    <button
                                        type='submit'
                                        className='bg-[#4555a5] cursor-pointer rounded py-2 px-6 text-white w-fit text-[18px]'
                                    >
                                        GÖNDER
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </Container>
            </Container>
        </div>
    );
};
export default FAQ;
