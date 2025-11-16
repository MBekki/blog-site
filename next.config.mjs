/** @type {import('next').NextConfig} */
const nextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'firuzbaglikaya.com',
                pathname: '**',
            },
        ],
    },
};

export default nextConfig;
