import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { lazy, useEffect } from 'react'
import { Route, Routes } from 'react-router'
import { MainLayout } from '@/layouts/MainLayout'
import HomePage from '@/pages/HomePage'
import { revealApp } from '@/utils/appReady'

// Secondary routes are code-split so the home page ships less JavaScript.
const ProjectPage = lazy(() => import('@/pages/ProjectPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))

export default function App() {
  useEffect(() => {
    revealApp()
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </LazyMotion>
    </MotionConfig>
  )
}
