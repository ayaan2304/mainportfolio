'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import s from './about.module.css'

gsap.registerPlugin(ScrollTrigger)

const SKILLS = [
  'Python',
  'Java',
  'JavaScript',
  'C',
  'SQL',
  'ReactJS',
  'HTML/CSS',
  'Node.js',
  'Flask',
  'Firebase',
  'PostgreSQL',
  'Arduino',
  'ESP32',
  'Docker',
  'Git/GitHub',
  'Linux',
  'Postman',
  'Render',
  'IoT Systems',
  'Machine Learning',
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        `.${s.divider}`,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      )

      gsap.fromTo(
        `.${s.grid}`,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      )

      gsap.fromTo(
        `.${s.skill}`,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: `.${s.skills}`,
            start: 'top 85%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={s.section} id="about">
      <div className={s.divider} />
      <div className={s.grid}>
        <span className={s.label}>About</span>
        <div>
          <div className={s.text}>
            <p>
              I&apos;m an aspiring AI/ML engineer pursuing a B.Tech in Computer
              Science and Engineering (AIML) at Kakatiya Institute of Technology
              and Science. I specialize in building intelligent IoT systems,
              real-time data pipelines, and full-stack applications that combine
              machine learning with practical hardware integration.
            </p>
            <p>
              From designing AIoT-based agricultural systems for crop disease
              prediction to developing React dashboards for real-time sensor
              visualization — I care about creating end-to-end solutions that
              solve real-world problems through data-driven decision-making.
            </p>
          </div>
          <div className={s.skills}>
            {SKILLS.map((skill) => (
              <span key={skill} className={s.skill}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
