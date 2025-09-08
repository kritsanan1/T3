/** @type {import("next").NextConfig} */
const config = {
  reactStrictMode: true,
  swcMinify: true,
  transpilePackages: ["@acme/api", "@acme/auth", "@acme/db", "@acme/ui", "@acme/validators"],
  experimental: {
    esmExternals: false,
  },
  env: {
    DATABASE_URL: process.env.DATABASE_URL,
  },
};

export default config;