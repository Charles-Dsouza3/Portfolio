/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/Charles_Dsouza_Resume-e2ff1d122a27.pdf',
        destination: '/Charles_Dsouza_Resume-7645056e8a91.pdf',
        permanent: false,
      },
      {
        source: '/Charles_Dsouza_Resume.pdf',
        destination: '/Charles_Dsouza_Resume-7645056e8a91.pdf',
        permanent: false,
      },
      {
        source: '/Charles_Dsouza_Resume-2ac9472db2c4.pdf',
        destination: '/Charles_Dsouza_Resume-7645056e8a91.pdf',
        permanent: false,
      },
    ];
  },
  images: {
    // Allows the devicon/simple-icons CDN used for the skill logos in Skills.tsx.
    // Swap these for locally hosted SVGs whenever you get a chance — one less
    // external dependency on a portfolio that's supposed to show off your work.
    remotePatterns: [
      { protocol: 'https', hostname: 'raw.githubusercontent.com' },
    ],
  },
};

export default nextConfig;
