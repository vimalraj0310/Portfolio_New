import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { BackToTop } from '@/components/BackToTop'
import { CustomCursor } from '@/components/CustomCursor'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { ScrollManager } from '@/components/ScrollManager'
import { ScrollProgress } from '@/components/ScrollProgress'
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider'

function PageFallback() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-primary" aria-hidden="true" />
      <span className="sr-only">Loading page…</span>
    </div>
  )
}

export function MainLayout() {
  return (
    <SmoothScrollProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-primary-strong focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <ScrollManager />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <CustomCursor />
    </SmoothScrollProvider>
  )
}
