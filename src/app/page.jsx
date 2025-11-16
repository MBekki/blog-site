import Container from '@/components/Container';
import AboutPdf from '@/components/HomeComponent/AboutPdf';
import Banner from '@/components/HomeComponent/Banner';
import Faq from '@/components/HomeComponent/Faq';
import Gallery from '@/components/HomeComponent/Gallery';
import News from '@/components/HomeComponent/News';
import Projects from '@/components/HomeComponent/Projects';
import Videos from '@/components/HomeComponent/Videos';
export default function Home() {
    return (
        <div className=''>
            <Banner />
            <AboutPdf />
            <Container>
                <hr className='my-14 border-[#dcdcdc]' />
            </Container>
            <Projects />
            <Container>
                <hr className='my-14 border-[#dcdcdc]' />
            </Container>
            <Faq />
            <Container>
                <hr className='my-14 border-[#dcdcdc]' />
            </Container>
            <News />
            <Container>
                <hr className='my-14 border-[#dcdcdc]' />
            </Container>
            <Gallery />
            <Container>
                <hr className='my-14 border-[#dcdcdc]' />
            </Container>
            <Videos />
        </div>
    );
}
