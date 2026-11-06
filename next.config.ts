import type { NextConfig } from "next";
import { LEGACY_SERVICE_REDIRECTS } from "./src/lib/catalogue/legacy-redirects";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...Object.entries(LEGACY_SERVICE_REDIRECTS).map(([slug, destination]) => ({
        source: `/services/${slug}`,
        destination,
        permanent: true,
      })),
      { source: "/services", destination: "/custom-ai-agents", permanent: true },
    ];
  },
};

export default nextConfig;
