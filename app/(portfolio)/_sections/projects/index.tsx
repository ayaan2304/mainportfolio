'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef } from 'react'
import { Link } from '@/components/ui/link'
import s from './projects.module.css'

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    title: '32-bit OS Kernel',
    description:
      'Designed 7 core low-level components including memory paging, interrupt handling, disk and serial I/O drivers, Virtual File System, FAT16 driver, ELF loader, and a bootloader with a user-space shell.',
    tags: ['x86', 'C', 'QEMU', 'Linux'],
    href: 'https://github.com/Sameerakhatoon/kernel',
  },
  {
    title: 'C Compiler',
    description:
      'Created a C99-compliant compiler (~95%) with a custom lexer, parser, AST, type system, symbol resolver, and x86 code generator supporting control flow, functions, structs/unions, and a full C preprocessor.',
    tags: ['x86', 'C', 'Linux', 'GCC'],
    href: 'https://github.com/Sameerakhatoon/compiler',
  },
  {
    title: 'TCP/IP Stack',
    description:
      'Implemented Layer 2/3 networking with ARP, switching, VLAN, routing (SPF/ECMP), IP-in-IP encapsulation, notification chains, and a CLI interface for configuration and monitoring.',
    tags: ['C', 'Networking', 'Multi-threading', 'Linux'],
    href: 'https://github.com/Sameerakhatoon/TCP-IP-Stack',
  },
  {
    title: 'Memory Leak Detector',
    description:
      'Built a memory leak detection tool that tracks dynamic allocations and identifies unreachable objects by analyzing object graphs, reporting 100% of leaks with detailed metadata.',
    tags: ['C', 'Data Structures', 'Linux', 'GCC'],
    href: 'https://github.com/Sameerakhatoon/Memory-Leak-Detector-MLD-for-C-Programs',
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
