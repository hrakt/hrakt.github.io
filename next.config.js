/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  async redirects() {
    // The old About and Portfolio pages now live on the home page.
    return [
      { source: "/about", destination: "/", permanent: true },
      { source: "/portfolio", destination: "/#projects", permanent: true },
    ];
  },
};
