import Accordion from '@/components/Accordion';
import Container from '@/components/Container';

const data = [
    {
        title: 'ŞEFFAF TÜRSAB',
        content: `Üyeleri ile etkileşim içinde olan, şeffaf bir şekilde mali bilançolarını paylaşan bir TÜRSAB sözü vermiştik. Bu doğrultuda Birliğimize ait bilançolarımızı, web sitemiz üzerinden belli aralıklarla üyelerimizle paylaşıyoruz.

https://www.tursab.org.tr/mali-tablolar`,
    },
    {
        title: 'KURUMSAL TÜRSAB',
        content: `ok kısa bir süre içerisinde ISO 9001:2015 Kalite Yönetim Sistemi Belgesi'ni Birliğimize kazandırarak, söz verdiğimiz gibi "KURUMSAL TÜRSAB" kimliğimiz ile yola devam ediyoruz.`,
    },
    {
        title: 'DİJİTAL TÜRSAB',
        content: `Sektörümüzün Dijital Yol Haritası’nı öncü kurum olarak yine biz belirledik. Meslektaşlarımızın işlerini daha etkili yapabilmeleri amacıyla TÜRSAB Mobil Uygulama, TÜRSAB Online, Karekodlu Plaka ve Online Acenta Sicil gibi birçok projeye imza attık. Daha fazlası için çalışmalarımızı aralıksız sürdürmeye devam ediyoruz.`,
    },
    {
        title: 'İTİBARLI TÜRSAB',
        content: `Dünyanın önde gelen turizm fuarlarında, en değerli paydaşların katıldığı global pazarlarda seyahat acentalarımızı temsil ettik. WTM Londra, ITB Berlin, IMEX Frankfurt, Sanganai Hlanganani, EMITT, Uzakrota Travel Summit ve Travel Turkey İzmir gibi daha birçok uluslararası platformda yer almaya devam edeceğiz.`,
    },
];

const FAQ = () => {
    return (
        <div className='mt-[74px]'>
            <div className='bg-[#333] py-2  text-[14px] text-[rgba(255,255,255,0.6)]'>
                <Container>VİZYONUMUZ</Container>
            </div>
            <Container>
                <div className='text-center text-[30px] mt-10 font-light'>
                    VİZYONUMUZ
                </div>
                <hr className='my-4 border-[#dcdcdc]' />
                <Container>
                    <Accordion items={data} />
                </Container>
            </Container>
        </div>
    );
};
export default FAQ;
