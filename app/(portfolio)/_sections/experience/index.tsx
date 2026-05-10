'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import s from './experience.module.css'

gsap.registerPlugin(ScrollTrigger)

const EXPERIENCE = [
  {
    period: 'Aug 2025 — Present',
    company: 'Seaionl Inc',
    role: 'Software Engineer',
    description:
      'Developing CertPing, a distributed SaaS platform for PKI and certificate lifecycle management. Designing event-driven microservices for automated SSL/TLS lifecycle operations across multi-cloud and on-prem environments.',
  },
  {
    period: 'May 2025 — Jul 2025',
    company: 'Athena Tech Systems',
    role: 'Software Engineer Intern',
    description:
      'Engineered a full-stack Java APM tool tracking 50+ JVM KPIs with a JMX/JFR-based sidecar agent and Kafka pipeline. Built secure microservices deployed on AKS with Docker, CI/CD, and real-time dashboards.',
  },
  {
    period: 'Jun 2024 — Aug 2024',
    company: 'NIT Warangal',
    role: 'AI/ML Intern',
    description:
      'Developed an end-to-end ML solution for predicting expensive CFD simulations, processing 25GB+ of data. Achieved 99.99% accuracy with a Flask backend for real-time prediction serving.',
  },
  {
    period: 'Freelance',
    company: 'FinOps',
    role: 'Software Engineer',
    description:
      'Built CloudBill, a SaaS billing platform for managed service providers. Developed a distributed system handling license validation, metering ingestion, and automated billing across hundreds of AWS accounts.',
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
