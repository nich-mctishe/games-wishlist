import type { NextConfig } from 'next'

// A project site on GitHub Pages lives under /<repository-name>, so the deploy
// workflow supplies BASE_PATH. Locally it is empty and the site is at the root.
const basePath = process.env.BASE_PATH ?? ''

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Do not let `next dev` write its own AGENTS.md; agent guidance lives in
  // CLAUDE.md and .claude/.
  agentRules: false,
  experimental: { agentUpgrade: false },
  // Pin the workspace root so a stray lockfile higher up the disk is ignored.
  turbopack: { root: import.meta.dirname },
}

export default nextConfig
