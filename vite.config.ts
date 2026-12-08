import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { profile } from './src/data/profile.ts'
import { projects } from './src/data/projects.ts'

const SITE_URL_TOKEN = '__SITE_URL__'
const LOCAL_FALLBACK_URL = 'http://localhost:4173'

/**
 * Resolve the public site URL used for canonical / Open Graph tags, the
 * sitemap and robots.txt. Priority:
 *   1. VITE_SITE_URL (set it once you have a custom domain)
 *   2. VERCEL_PROJECT_PRODUCTION_URL (provided automatically by Vercel builds)
 *   3. localhost fallback for local builds
 */
function resolveSiteUrl(mode: string): { url: string; isFallback: boolean } {
  const env = loadEnv(mode, process.cwd(), '')
  const explicit = env.VITE_SITE_URL?.trim()
  const vercelProduction = env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  const candidate = explicit || (vercelProduction ? `https://${vercelProduction}` : '')
  if (candidate) return { url: candidate.replace(/\/+$/, ''), isFallback: false }
  return { url: LOCAL_FALLBACK_URL, isFallback: true }
}

function buildJsonLd(siteUrl: string): string {
  const sameAs = [profile.social.linkedin, profile.social.github].filter(Boolean)
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.fullName,
    jobTitle: profile.role,
    url: `${siteUrl}/`,
    image: `${siteUrl}/og-image.png`,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.city,
      addressRegion: profile.location.region,
      addressCountry: profile.location.country,
    },
    worksFor: { '@type': 'Organization', name: 'RSPM Infotech Pvt. Ltd.' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'SMASC Degree College' },
    knowsAbout: ['React.js', 'Node.js', 'Express.js', 'Microsoft SQL Server', 'REST APIs', 'RFID', 'Industrial IoT'],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  }
  // Escape "<" so the JSON can never close the surrounding <script> element.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return `<script type="application/ld+json">${json}</script>`
}

function buildSitemap(siteUrl: string): string {
  const lastmod = new Date().toISOString().slice(0, 10)
  const urls = [
    { loc: `${siteUrl}/`, priority: '1.0' },
    ...projects.map((project) => ({ loc: `${siteUrl}/projects/${project.slug}`, priority: '0.8' })),
  ]
  const entries = urls
    .map(
      ({ loc, priority }) =>
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`,
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
}

function buildRobots(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
}

function portfolioSeo(siteUrl: string, isFallback: boolean): Plugin {
  let outDir = 'dist'
  return {
    name: 'portfolio-seo',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
      if (config.command === 'build' && isFallback) {
        config.logger.warn(
          `\n[portfolio-seo] No VITE_SITE_URL or VERCEL_PROJECT_PRODUCTION_URL found — using ${LOCAL_FALLBACK_URL} for canonical URLs and the sitemap. This is expected for local builds only.\n`,
        )
      }
    },
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const result = html.replaceAll(SITE_URL_TOKEN, siteUrl).replace('<!--app:json-ld-->', buildJsonLd(siteUrl))
        if (!ctx.bundle) return result
        // Fonts are otherwise discovered only after CSS is parsed and layout runs; preloading the
        // Latin subsets used above the fold lets the loader (which waits for fonts) finish sooner.
        const preloads = Object.keys(ctx.bundle)
          .filter((fileName) => /(?:^|\/)(?:inter|space-grotesk|jetbrains-mono)-latin-wght-normal-[\w-]+\.woff2$/.test(fileName))
          .sort()
          .map((fileName) => `<link rel="preload" href="/${fileName}" as="font" type="font/woff2" crossorigin />`)
        return result.replace(/\n\s*<\/head>/, `\n    ${preloads.join('\n    ')}\n  </head>`)
      },
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobots(siteUrl) })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap(siteUrl) })
    },
    async writeBundle() {
      // Vercel serves 404.html (with a real 404 status) for unknown paths.
      // It is the SPA shell, so React Router renders the branded Not Found page.
      const html = await readFile(path.join(outDir, 'index.html'), 'utf8')
      const notFoundHtml = html.replace(
        '<meta name="robots" content="index, follow" />',
        '<meta name="robots" content="noindex, follow" />',
      )
      await writeFile(path.join(outDir, '404.html'), notFoundHtml)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { url: siteUrl, isFallback } = resolveSiteUrl(mode)

  return {
    plugins: [react(), tailwindcss(), portfolioSeo(siteUrl, isFallback)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    build: {
      // three.js lives in its own lazily-loaded chunk (the hero scene), so a
      // larger limit for that single async chunk is expected.
      chunkSizeWarningLimit: 1000,
      rolldownOptions: {
        output: {
          // Stable vendor chunks download in parallel and stay cached across deploys.
          // three.js / React Three Fiber are intentionally not listed: they remain in
          // the lazily-loaded hero scene chunk.
          codeSplitting: {
            groups: [
              { name: 'react-vendor', test: /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|cookie)[\\/]/ },
              { name: 'motion-vendor', test: /[\\/]node_modules[\\/](motion|motion-dom|motion-utils|framer-motion)[\\/]/ },
              { name: 'gsap-vendor', test: /[\\/]node_modules[\\/](gsap|@gsap[\\/]react|lenis)[\\/]/ },
            ],
          },
        },
      },
    },
  }
})
