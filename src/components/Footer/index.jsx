import Link from 'next/link';
import Container from '../Container';
import { links } from '../Navbar/helper';
import { FaFacebookF, FaTwitter } from 'react-icons/fa';
import { TiSocialInstagram } from 'react-icons/ti';
import { FaYoutube, FaLinkedinIn } from 'react-icons/fa6';

const socialLinks = [
    {
        icon: <FaFacebookF />,
    },
    {
        icon: <FaTwitter />,
    },
    {
        icon: <TiSocialInstagram />,
    },
    {
        icon: <FaYoutube />,
    },
    {
        icon: <FaLinkedinIn />,
    },
];

export default () => {
    return (
        <div className='footer'>
            <Container>
                <div className='flex justify-center gap-6 flex-wrap'>
                    {links.map((item, index) => (
                        <Link
                            key={index + 1}
                            href={item.path}
                            className='text-white capitalize text-[14px]'
                        >
                            {item.tilte}
                        </Link>
                    ))}
                </div>
                <div className=' border-t border-[#ffffff44] pt-[30px] mt-[30px] flex justify-center flex-wrap gap-6'>
                    {socialLinks.map((item, index) => (
                        <div
                            key={index + 1}
                            className='w-[35px] h-[35px] rounded-full border border-[#ffffff44] text-white hover:text-[#333] hover:bg-white transition-all flex items-center justify-center cursor-pointer text-[18px]'
                        >
                            {item.icon}
                        </div>
                    ))}
                </div>
                <p className='text-center text-[#ffffff44] my-6 text-[14px]'>
                    © Firuz Bağlıkaya 2022 | Her hakkı saklıdır.
                </p>
            </Container>
        </div>
    );
};
