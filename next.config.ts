import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Song covers for the AI music case are hosted on lykkeliga.dk.
    remotePatterns: [new URL("https://lykkeliga.dk/wp-content/uploads/**")],
  },
  async redirects() {
    return [
      {
        source: "/forside",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
