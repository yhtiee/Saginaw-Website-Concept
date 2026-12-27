import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";

// In dev mode Next.js only trusts "localhost". This also trusts this computer's own addresses, so the site
// works at 127.0.0.1 and on a phone on the same Wi-Fi. Without it the page shows but nothing moves.
const own = Object.values(networkInterfaces()).flatMap((list) => list ?? []).map((a) => a.address);

const nextConfig: NextConfig = { allowedDevOrigins: ["127.0.0.1", ...own] };

export default nextConfig;
