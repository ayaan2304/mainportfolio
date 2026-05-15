'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import s from './experience.module.css'

gsap.registerPlugin(ScrollTrigger)

const EXPERIENCE = [
  {
    period: 'Jun 2025 — Jul 2025',
    company: 'National Institute of Technology, Warangal',
    role: 'Summer Intern (AIoT & Machine Learning)',
    description:
      'Designed an AIoT-based agricultural system integrating ESP32, Firebase, and Flask for real-time crop disease prediction achieving 90% accuracy. Developed a ReactJS dashboard enabling real-time visualization of sensor data, reducing manual diagnosis time by 60%. Deployed a Random Forest model via Flask API for instant disease prediction across the dashboard.',
  },
  {
    period: 'Dec 2023 — Feb 2024',
    company: 'Itntrainz (Remote)',
    role: 'Full Stack Development Intern',
    description:
      'Developed responsive front-end interfaces using ReactJS, HTML, CSS, and JavaScript, improving load speed by 25%. Built and integrated RESTful APIs and implemented Firebase authentication to enhance system security. Collaborated in Agile sprints and contributed through Git/GitHub version control and peer code reviews.',
  },
  {
    period: 'Nov 2024',
    company: 'NASA Space Apps Hackathon',
    role: 'Developer — PACE in Classrooms',
    description:
      'Created a platform to transform NASA PACE satellite data into structured, interactive educational content. Built a ReactJS module improving accessibility for students and educators using open NASA datasets at a national-level hackathon.',
  },
]

export function Experience() {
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

      const items = gsap.utils.toArray<HTMLElement>(`.${s.item}`)
      items.forEach((item, i) => {
        gsap.fromTo(
          item,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
            },
          }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={s.section} id="experience">
      <div className={s.divider} />
      <div className={s.header}>
        <span className={s.label}>Experience</span>
      </div>
      <div className={s.timeline}>
        {EXPERIENCE.map((exp) => (
          <div key={exp.company} className={s.item}>
            <span className={s.period}>{exp.period}</span>
            <div className={s.info}>
              <h3 className={s.company}>{exp.company}</h3>
              <span className={s.role}>{exp.role}</span>
            </div>
            <p className={s.description}>{exp.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
