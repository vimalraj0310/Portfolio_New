/// <reference types="vite/client" />

/** Public site URL resolved at build time (see vite.config.ts). */
declare const __SITE_URL__: string

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_FORMSPREE_FORM_ID?: string
  readonly VITE_EMAILJS_SERVICE_ID?: string
  readonly VITE_EMAILJS_TEMPLATE_ID?: string
  readonly VITE_EMAILJS_PUBLIC_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
