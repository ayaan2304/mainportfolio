'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { Link } from '@/components/ui/link'
import s from './projects.module.css'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    title: 'AIoT-Based Crop Disease Prediction System',
    description:
      'Designed an end-to-end AIoT system integrating ESP32 microcontroller, Firebase real-time database, and Flask ML backend for automated crop disease detection with 90% accuracy. Developed a React dashboard for live sensor data visualization and instant disease predictions, reducing manual diagnosis time by 60%.',
    tags: ['ESP32', 'Firebase', 'Flask', 'React', 'Python', 'IoT'],
    href: 'https://github.com/ayaan2304',
  },
  {
    title: 'Real-Time Sensor Data Dashboard',
    description:
      'Built a responsive React dashboard enabling farmers and agricultural professionals to visualize real-time sensor data from distributed IoT devices. Features live metrics, predictive analytics integration, and mobile-optimized interface improving decision-making efficiency.',
    tags: ['ReactJS', 'JavaScript', 'Firebase', 'CSS', 'Responsive Design'],
    href: 'https://github.com/ayaan2304',
  },
  {
    title: 'PACE in Classrooms (NASA Space Apps)',
    description:
      'Created an interactive educational platform transforming NASA PACE satellite data into structured, accessible content for students and educators. Built using open NASA datasets and modern React components to make complex Earth science data understandable and engaging.',
    tags: ['ReactJS', 'NASA APIs', 'Education', 'Data Visualization'],
    href: 'https://github.com/ayaan2304',
  },
]

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(`.${s.card}`)

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={s.section} id="projects">
      <div className={s.header}>
        <span className={s.label}>Selected Work</span>
        <span className={s.count}>
          ({String(PROJECTS.length).padStart(2, '0')})
        </span>
      </div>
      <div className={s.grid}>
        {PROJECTS.map((project) => (
          <Link key={project.title} href={project.href} className={s.card}>
            <div className={s.cardHeader}>
              <h3 className={s.cardTitle}>{project.title}</h3>
              <span className={s.arrow}>&#8599;</span>
            </div>
            <p className={s.cardDescription}>{project.description}</p>
            <div className={s.tags}>
              {project.tags.map((tag) => (
                <span key={tag} className={s.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
