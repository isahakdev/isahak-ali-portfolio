/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Relative asset prefix so the same build works at Netlify root (/)
  // and under the GitHub Pages project path (/isahak-ali-portfolio/).
  assetPrefix: './',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
