import Accordion from '@/components/Accordion';
import Container from '@/components/Container';
import Image from 'next/image';

const data = [
    {
        title: 'TÜRSAB ACENTA YAZILIMI',
        content: `TÜRSAB ACENTA YAZILIMI HAYATA GEÇTİ

Büyük çaplı iş yapan firmalarımız, halihazırda yaptıkları işlere uygun, maliyetleri yüksek programlar kullanmaktayken üyelerimizin birçoğu uygun program üzerinden değil, Excel, Word gibi genel yazılımlar üzerinden işlerini görmekte, online programlara ulaşamamaktaydı. Birçok üyemizin; veri bankası oluşturmalarını ve satış raporlaması yapmalarını sağlayacak programı bulunmuyordu. Bunların yanında üyelerimiz; internet üzerinden çalışan, her yerden müşteri bilgilerine ulaşabilecekleri, işlerini takip ederek rezervasyon yapabilecekleri bir programa ihtiyaç duymaktaydılar.

Mevcut durumdan hareketle seyahat acentalarımızın dijitalleşme süreçlerine katkı sağlayacak ve bu alandaki ihtiyaçlarına yanıt verecek önemli bir çalışma olan TÜRSAB ACENTA YAZILIMI'nı hayata geçirdik.

Sürekli geliştireceğimiz programı gelecekte online rezervasyonların da yapılabileceği bir platform haline getirme hedefimiz olduğunu da ayrıca belirtmek isteriz.

Detaylı bilgi ve ücretsiz kullanım için;
https://www.tursab.org.tr/tursab-yazilimi`,
    },
    {
        title: 'TÜRSAB ROTA',
        content: `Türkiye seyahat endüstrisine yeni bir soluk getirecek olan ülke ekonomisine önemli katkı sağlayacak “Turizmin Yeni Rotası” TÜRSAB Rota projesini hayata geçmiştir.

Seyahat acentalarımızın kendi aralarındaki iş birliği olanaklarını artırmayı ve tüketicilere yepyeni turizm rotaları sunmalarını amaçlayan TÜRSAB ROTA platformuna başvuru ve detaylı bilgi için https://www.tursab.org.tr/tursab-rota web sitesini ziyaret edebilirsiniz.`,
    },
    {
        title: 'ÜYELERİMİZE ÖZEL TÜRSAB KART',
        content: `TÜRSAB KART, sağlık hizmetlerinden eğitime, yeme-içmeden özel etkinliklere, giyimden teknolojiye kadar uzanan geniş bir yelpazede, çeşitli markalarla iş birliği yaparak TÜRSAB üyelerine ayrıcalıklı fırsatlar ve faydalar sunma amacıyla dinamik bir sadakat programı olarak tasarlanmış avantaj kart projemizdir.

Üyelerimiz, seçeceği fayda modelinin koşullarına bağlı olarak TÜRSAB Kartlarını gerek kişisel gerekse acentalarına özel ihtiyaçları için kullanabilmektedir.

18 ayrı kategoride 302 marka ve 312 adet fırsatın sunulduğu TÜRSAB Kart indirimlerinden bugüne kadar 2.031 seyahat acentamız faydalandı.

TÜRSAB Kart’a, TÜRSAB Online uygulaması ile mobil kullanıma açıldıktan sonra sanal cüzdan da entegre edilecek. Böylelikle acentalarımız için kredi olanaklarını da içeren ek özellikler devreye girecektir.

Ücretsiz TÜRSAB Kart başvurusu ve detaylı bilgi için https://www.tursab.org.tr/tursab-kart web sitesini ziyaret edebilirsiniz.`,
    },
    {
        title: 'ONLINE ACENTA SİCİL PROJESİ',
        content: `Üyelerimizin TÜRSAB ile ilgili işlemlerini daha hızlı ve kolay yapabilmeleri için departmanlarımıza özel yazılımlar geliştirdik, veri güvenliği için sunucularımızı bulut sistemine taşıdık. Üyelerimiz sistem üzerinden taleplerini iletebiliyor, başvuru ve değişiklik bildirimlerini online olarak gerçekleştirebiliyor.

Yapılan tüm işlemlerin nasıl yapılacağının anlatıldığı kısa tanıtım videolarını çok yakın zamanda TÜRSAB TV, TÜRSAB web sayfamız ve dijital kanallarımızdan yayınlayacağız.`,
    },
];

const Projects = () => {
    return (
        <div className='mt-[74px]'>
            <div>
                <img
                    src='https://firuzbaglikaya.com/Assets/Files/projeler.jpg'
                    alt=''
                />
            </div>
            <div className='bg-[#333] py-2  text-[14px] text-[rgba(255,255,255,0.6)]'>
                <Container>Projeler</Container>
            </div>
            <Container>
                <div className='text-center text-[30px] mt-10 font-light'>
                    Projeler
                </div>
                <hr className='my-4 border-[#dcdcdc]' />
                <Container>
                    <Accordion items={data} />
                </Container>
            </Container>
        </div>
    );
};
export default Projects;
