import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/tech", destination: "/tech/overview", permanent: false },
      {
        source: "/user-guide",
        destination: "/user-guide/overview",
        permanent: false,
      },
    ]
  },
  transpilePackages: ["@workspace/ui"],
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  typedRoutes: true,
  experimental: {
    cachedNavigations: true,
    inlineCss: true,
    prefetchInlining: true,
    turbopackRustReactCompiler: true,
    typedEnv: true,
    useOffline: true,
  },
}

export default nextConfig
