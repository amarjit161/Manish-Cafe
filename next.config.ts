import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Short public URLs for the customer auth pages. Rewrites keep the short
  // URL in the address bar. The middleware only matches /customer/*, so it
  // doesn't run for these, which matches its current behaviour (these three
  // pages are public paths it lets straight through).
  async rewrites() {
    return [
      { source: "/login", destination: "/customer/login" },
      { source: "/signup", destination: "/customer/signup" },
      { source: "/forgot-password", destination: "/customer/forgot-password" },
    ];
  },
};

export default nextConfig;
