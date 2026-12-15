/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // ライバーガイド（ウェブ冊子）: /guide で public/guide/index.html を表示
  async rewrites() {
    return [
      { source: "/guide", destination: "/guide/index.html" },
      { source: "/guide/", destination: "/guide/index.html" },
    ];
  },
};

export default nextConfig;
