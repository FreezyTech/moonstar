import React, { lazy, Suspense } from 'react'
import Hero from './Hero'

const Room = lazy(() => import('./Room'))
const AboutSection = lazy(() => import('./AboutSection'))

const Home = () => {
  return (
    <div>
      <Hero />
      <Suspense fallback={null}>
        <Room />
      </Suspense>
      <Suspense fallback={null}>
        <AboutSection />
      </Suspense>
    </div>
  )
}
export default Home