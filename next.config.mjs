/** @type {import('next').NextConfig} */
const nextConfig = {
  // Transpile GSAP for proper webpack handling
  transpilePackages: ["gsap"],
};

export default nextConfig;
