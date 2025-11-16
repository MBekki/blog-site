import Link from 'next/link';
import Container from '../Container';

const data = [
    {
        title: 'TÜRSAB ROTA',
        desc: 'Türkiye seyahat endüstrisine yeni bir soluk getirecek olan ülke ekonomisine önemli katkı sağlayacak “Turizmin Yeni Rotası” TÜRSAB Rota projesini hayata geçmiştir.',
    },
    {
        title: 'ÜYELERİMİZE ÖZEL TÜRSAB KART',
        desc: 'TÜRSAB KART, sağlık hizmetlerinden eğitime, yeme-içmeden özel etkinliklere, giyimden teknolojiye kadar uzanan geniş bir yelpazede, çeşitli markalarla iş birliği yaparak...',
    },
    {
        title: 'ONLINE ACENTA SİCİL PROJESİ',
        desc: 'Üyelerimizin TÜRSAB ile ilgili işlemlerini daha hızlı ve kolay yapabilmeleri için departmanlarımıza özel yazılımlar geliştirdik, veri güvenliği için sunucularımızı bulut sistemine taşıdık..',
    },
];

export default () => {
    return (
        <Container>
            <div className='text-center text-[30px] font-light'>PROJELER</div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8'>
                {data.map((item, index) => (
                    <div
                        key={index + 1}
                        className='bg-white shadow-md p-5 pb-12'
                    >
                        <div className='text-center font-semibold text-[17px]'>
                            {item.title}
                        </div>
                        <hr className='my-4 border-[#dcdcdc]' />
                        <div className='text-[#888] text-center text-[14px]'>
                            {item.desc}
                        </div>
                    </div>
                ))}
            </div>
            <div className='flex justify-center'>
                <Link
                    href={'/projects'}
                    className='bg-[#4555a5] hover:bg-[#233175] transition-all md:text-[18px] py-1.5 px-2 md:px-7 rounded text-white mt-8 font-medium text-center'
                >
                    TÜM PROJELERİ GÖRMEK İÇİN TIKLAYINIZ
                </Link>
            </div>
        </Container>
    );
};
