/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  async redirects() {
    return [
      // the old Teles Agent page isn't featured yet
      { source: "/agent", destination: "/", permanent: true },
      // old static-site file names
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/:page.html", destination: "/:page", permanent: true },
      { source: "/blog/:post.html", destination: "/blog/:post", permanent: true },
    ];
  },
};

export default nextConfig;
