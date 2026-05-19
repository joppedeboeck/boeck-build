/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // SVG bestanden toestaan via next/image
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
}

module.exports = nextConfig
