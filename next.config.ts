import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/recruiter": ["./private/recruiter-interview.bin"],
    "/recruiter/interview/*": ["./private/recruiter-interview.bin"],
  },
  async headers() {
    return [{
      source: "/recruiter/:path*",
      headers: [
        { key: "Cache-Control", value: "private, no-store, max-age=0" },
        { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        { key: "Referrer-Policy", value: "no-referrer" },
      ],
    }];
  },
};

export default nextConfig;
