/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hasil build = file HTML statis di folder out/, di-deploy ke GitHub Pages.
  output: "export",
  // Tanpa trailing slash supaya /artikel jadi artikel.html (URL lama tetap sama).
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
