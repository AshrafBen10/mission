import type {NextConfig} from "next";

const config: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@heroui/react", "@heroui/styles"],
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default config;
