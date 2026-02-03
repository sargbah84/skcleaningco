/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    PORT: process.env.APP_PORT || '5178',
  },
}

module.exports = nextConfig
