/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  async redirects() {
    // The old Portfolio page now lives on the home page.
    return [{ source: "/portfolio", destination: "/", permanent: true }];
  },
};
