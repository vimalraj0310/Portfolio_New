import { Seo } from '@/components/Seo'
import { About } from '@/sections/About'
import { Contact } from '@/sections/Contact'
import { Education } from '@/sections/Education'
import { Experience } from '@/sections/Experience'
import { Hero } from '@/sections/Hero'
import { Projects } from '@/sections/Projects'
import { Services } from '@/sections/Services'
import { Skills } from '@/sections/Skills'

export default function HomePage() {
  return (
    <>
      <Seo
        title="Vimalraj — Full Stack Developer | React.js · Node.js · Three.js"
        description="Vimalraj is a Full Stack Developer in Chennai, India building responsive web applications, enterprise management systems, REST APIs and SQL Server solutions with React.js and Node.js."
        path="/"
      />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Services />
      <Education />
      <Contact />
    </>
  )
}
