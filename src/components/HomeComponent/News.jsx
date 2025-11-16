import Link from 'next/link';
import Container from '../Container';
import Image from 'next/image';

const data = [
    {
        title: 'Sivas Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        desc: 'Türkiye turumuzda, Anadolu’nun birbirinden değerli şehirlerini gezip, seyahat acentası temsilcilerimizle buluşmaya devam ediyoruz. Cumhuriyetimizin 99. yılında, bağımsızlığımızın temellerinin atıldığı Sivas’ta',
        img: 'https://firuzbaglikaya.com/Assets/img/haberler/119.jpg',
    },
    {
        title: 'Kastamonu Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        desc: 'Türkiye turumuzdaki yolculuğumuza, Kastamonu ile devam ediyoruz. Doğanın en güzel yönlerini yansıtan ve kültürel zenginliğiyle öne çıkan kentimiz Kastamonu’da seyahat acentalarımızla kahvaltı',
        img: 'https://firuzbaglikaya.com/Assets/img/haberler/118.jpg',
    },
    {
        title: 'Safranbolu Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        desc: "Karabük’ün, Osmanlı'dan kalan mimarisi ile ünlü Safranbolu ilçesinde bir araya geldiğimiz akşam yemeğinde meslektaşlarımızla birçok konuyu karşılıklı istişare etme imkânı yakaladık.",
        img: 'https://firuzbaglikaya.com/Assets/img/haberler/117.jpg',
    },
    {
        title: 'Bartın Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        desc: 'Gastronomi başta olmak üzere birçok turizm segmentinde öne çıkan ve Batı Karadeniz’in en gözde destinasyonlarından biri olan Bartın’da faaliyet gösteren üyelerimizle güzel bir aile',
        img: 'https://firuzbaglikaya.com/Assets/img/haberler/116.jpg',
    },
    {
        title: 'Zonguldak Bölgesinde Faaliyet Gösteren Meslektaşlarımla Bir Araya Geldik',
        desc: "TÜRSAB Heyetimizle beraber çıktığımız Türkiye turumuzun dördüncü etabını Zonguldak ile başlattık. Karadeniz sahilleriyle, gölleriyle, doğasıyla ve tarihi mekanları ile Batı Karadeniz'in görülmesi gereken",
        img: 'https://firuzbaglikaya.com/Assets/img/haberler/115.jpg',
    },
    {
        title: 'TÜRSAB Heyetimizle Beraber Gelibolu Kaymakamı Bekir Abacı’yı Ziyaret Ettik',
        desc: 'turunda, Gelibolu Kaymakamı Bekir Abacı’yı makamında ziyaret ettik. Ziyaretimiz esnasında, şehrin artan turizm potansiyelini geliştirmek için',
        img: 'https://firuzbaglikaya.com/Assets/img/haberler/114.jpg',
    },
];

export default () => {
    return (
        <Container>
            <div className='text-center text-[30px] font-light'>HABERLER</div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8'>
                {data.map((item, index) => (
                    <div key={index + 1} className='bg-white shadow-md p-4 '>
                        <div className='relative w-full h-[200px]'>
                            <Image
                                src={item.img}
                                fill
                                alt='news image'
                                priority
                                sizes='100%'
                                className='object-cover'
                            />
                        </div>
                        <div className='text-center font-semibold text-[17px] mt-3'>
                            {item.title}
                        </div>
                        <hr className='my-4 border-[#dcdcdc]' />
                        <div className='text-[#888] text-center text-[14px]'>
                            {item.desc}
                        </div>
                        <div className='mt-3 flex justify-center'>
                            <button className='border transition-all rounded px-4 cursor-pointer py-1 text-[14px] border-black hover:border-[#4555a5] hover:bg-[#4555a5] hover:text-white'>
                                DEVAMI İÇİN TIKLAYIN
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className='flex justify-center'>
                <Link
                    href={'/news'}
                    className='bg-[#4555a5] hover:bg-[#233175] transition-all md:text-[18px] py-1.5 px-2 md:px-7 rounded text-white mt-8 font-medium text-center'
                >
                    TÜM HABERLER İÇİN TIKLAYIN
                </Link>
            </div>
        </Container>
    );
};
