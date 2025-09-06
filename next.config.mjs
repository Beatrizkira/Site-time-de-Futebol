/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    domains: ['blob.v0.dev'],
  },
  async redirects() {
    return [
      {
        source: '/',
        has: [
          {
            type: 'host',
            value: 'www.novauniaofutclube.com',
          },
        ],
        destination: 'https://novauniaofutclube.com',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
