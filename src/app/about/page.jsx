import Container from '@/components/Container';

const About = () => {
    return (
        <div className='mt-[74px]'>
            <div className='bg-[#333] py-2  text-[14px] text-[rgba(255,255,255,0.6)]'>
                <Container>TÜRSAB Başkanı Firuz Bağlıkaya</Container>
            </div>
            <Container>
                <div className='grid grid-cols-12 mt-10 items-center gap-5'>
                    <div className='col-span-4'>
                        <img
                            src='https://firuzbaglikaya.com/Assets/Files/fsefefew.png'
                            alt=''
                        />
                    </div>
                    <div className='col-span-8 flex flex-col gap-4 text-[#565a5c]'>
                        <div className='font-bold text-[22px]'>
                            Firuz Barbaros Bağlıkaya
                        </div>
                        <div className='text-[14px]'>
                            Ankara’da aldığı otelcilik ve turizm eğitiminin
                            ardından, Yabancı Diller Yüksek Okulunu bitirdi.
                            Almanya’da yabancı dil eğitimi gördü.
                        </div>
                        <div className='text-[14px]'>
                            1980 yılında turizm sektöründe otelcilik ve seyahat
                            acentacılığı alanlarında çalışmaya başladı.
                        </div>
                        <div className='text-[14px]'>
                            1995 yılından itibaren Rusya, Finlandiya, Norveç,
                            İsveç ve Danimarka’da Detur ismiyle tur operatörlüğü
                            faaliyetlerine başladı. 2019 yılı itibarıyla Detur,
                            kuzey ülkelerinde yıllık 250 binin üzerinde turiste
                            ulaşım, konaklama ve servis hizmeti verdi.
                        </div>
                        <div className='text-[14px]'>
                            Bir dönem Türkiye Basketbol Federasyonu’nda Yönetim
                            Kurulu Üyeliği de yapan Firuz Bağlıkaya, Türkiye ve
                            Avrupa’da; FIBA Dünya Basketbol Şampiyonası, Dünya
                            Golf Şampiyonası ve Final Four Avrupa Basketbol
                            Şampiyonası gibi önemli uluslararası
                            organizasyonları yaptı. Halen Final Four ve
                            Euroleague’in tek yetkili seyahat acentasıdır.
                        </div>
                        <div className='text-[14px]'>
                            2011-2014 yılları arasında Türkiye Seyahat
                            Acentaları Birliği (TÜRSAB) 2. Başkanlık görevinin
                            ardından, 2018 Mart ayından bu yana 2 dönemdir
                            TÜRSAB Başkanlığı görevini sürdürmektedir.
                        </div>
                        <div className='text-[14px]'>
                            Bağlıkaya, Uluslararası Kongre ve Sergi Sarayı
                            (UKTAŞ) Yönetim Kurulu Başkanlığı görevinin yanı
                            sıra; İstanbul Kongre ve Ziyaretçi Bürosu (ICVB)
                            İcra Kurulu Başkan Vekili, Dış Ekonomik İlişkiler
                            Kurulu (DEİK) Yönetim Kurulu Üyesi, Turizm ve
                            Seyahat Acentaları Vakfı (TURSAV) Başkanı ve
                            Mütevelli Heyeti Başkanı, Turizm Geliştirme ve
                            Eğitim Vakfı (TUGEV) Yönetim Kurulu Başkan Vekilliği
                            ile Türkiye Odalar ve Borsalar Birliği (TOBB)
                            Seyahat Acentaları ve Rehberler Meclis Başkanlığı
                            görevlerini de yürütmektedir.
                        </div>
                        <div className='text-[14px]'>
                            Evli ve 4 çocuk babasıdır. İngilizce konuşmaktadır.
                        </div>
                        <div className='text-[14px]'>
                            2017 yılından bu yana ihale ile işletme hakkını
                            kazandığı Anadolu Kültürel Girişimcilik, T.C Kültür
                            ve Turizm Bakanlığı’na bağlı müze ve ören yerlerinin
                            ticari işletmesini yapmaktadır. 180’in üzerinde müze
                            ve ören yeri ile dünyanın en büyük müze mağaza
                            zinciri konumundadır ve Türkiye’nin tanıtımına büyük
                            katkı sağlamaktadır.
                        </div>
                        <button className='bg-[#4555a5] cursor-pointer rounded py-2 px-6 text-white w-fit text-[18px]'>
                            CV In English
                        </button>
                    </div>
                </div>
            </Container>
        </div>
    );
};
export default About;
