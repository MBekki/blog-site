import Link from 'next/link';
import Container from '../Container';

const data = [
    {
        title: 'ŞEFFAF TÜRSAB',
        desc: 'Üyeleri ile etkileşim içinde olan, şeffaf bir şekilde mali bilançolarını paylaşan bir TÜRSAB sözü vermiştik. Bu doğrultuda Birliğimize ait bilançolarımızı, web sitemiz üzerinden belli aralıklarla üyelerimizle paylaşıyoruz.',
    },
    {
        title: 'KURUMSAL TÜRSAB',
        desc: 'Çok kısa bir süre içerisinde ISO 9001:2015 Kalite Yönetim Sistemi Belgesi\'ni Birliğimize kazandırarak, söz verdiğimiz gibi "KURUMSAL TÜRSAB" kimliğimiz ile yola devam ediyoruz..',
    },
    {
        title: 'DİJİTAL TÜRSAB',
        desc: 'Sektörümüzün Dijital Yol Haritası’nı öncü kurum olarak yine biz belirledik. Meslektaşlarımızın işlerini daha etkili yapabilmeleri amacıyla TÜRSAB Mobil Uygulama, TÜRSAB Online, Karekodlu Plaka ve Online Acenta Sicil gibi birçok projeye imza attık.',
    },
];

export default () => {
    return (
        <Container>
            <div className='text-center text-[30px] font-light'>VİZYONUMUZ</div>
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
                    href={'/faq'}
                    className='bg-[#4555a5] hover:bg-[#233175] transition-all md:text-[18px] py-1.5 px-2 md:px-7 rounded text-white mt-8 font-medium text-center'
                >
                    TÜM PROJELERİ GÖRMEK İÇİN TIKLAYINIZ
                </Link>
            </div>
        </Container>
    );
};
