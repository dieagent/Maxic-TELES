/** @type {import('next').NextConfig} */
// Fully static export: no Node server, no cold starts, served like a CDN.
// Security headers + redirects are handled by the host (_redirects file and
// Render static-site `headers` config) because output:export doesn't support them here.
const nextConfig = {
  output: "export",
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
