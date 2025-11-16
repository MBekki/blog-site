import Image from 'next/image';
import Container from '../Container';

export default () => {
    return (
        <Container>
            <div className='flex flex-col items-center mt-16'>
                <div>
                    <Image
                        src={
                            'https://firuzbaglikaya.com/assets/img/brosur-1.png'
                        }
                        className='rounded'
                        width={400}
                        height={400}
                        alt='about'
                    />
                </div>
                <div className='bg-[#4555a5] hover:bg-[#233175] transition-all md:text-[18px] py-1.5 md:px-7 rounded text-white mt-8 font-medium text-center px-2'>
                    İNCELEMEK İÇİN LÜTFEN KİTAPÇIĞIN ÜZERİNE TIKLAYINIZ
                </div>
            </div>
        </Container>
    );
};
