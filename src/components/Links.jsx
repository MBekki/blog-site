import { FaFacebookF, FaTwitter } from 'react-icons/fa';
import { TiSocialInstagram } from 'react-icons/ti';
import { FaYoutube, FaLinkedinIn } from 'react-icons/fa6';

const data = [
    {
        icon: <FaFacebookF />,
        bg: '#3b5998',
    },
    {
        icon: <FaTwitter />,
        bg: '#00acee',
    },
    {
        icon: <TiSocialInstagram />,
        bg: '#C13584',
    },
    {
        icon: <FaLinkedinIn />,
        bg: '#0e76a8',
    },
    {
        icon: <FaYoutube />,
        bg: '#FF0000',
    },
];

export default () => {
    return (
        <div className='fixed top-[25%] left-0 hidden lg:block z-99999'>
            {data.map((item, ind) => {
                return (
                    <a
                        href='#'
                        key={ind + 1}
                        style={{
                            background: item.bg,
                        }}
                        className={` w-[42px] hover:w-[52px] transition-all h-[42px] flex justify-center items-center text-white text-[24px]`}
                    >
                        {item.icon}
                    </a>
                );
            })}
        </div>
    );
};
