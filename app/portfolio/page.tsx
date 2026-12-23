'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import styles from './portfolio.module.css'

type PortfolioSection = {
  id: string
  title: string
  eyebrow: string
  summary: string
  body: string[]
  points: string[]
}

type PortfolioCase = {
  id: string
  label: string
  index: string
  title: string
  description: string
  meta: string[]
  sections: PortfolioSection[]
}

const portfolioCases: PortfolioCase[] = [
  {
    id: 'ui',
    label: 'UI',
    index: '01',
    title: 'Interfaces that belong to the world',
    description:
      'A working notebook about spatial interfaces, readable motion and feedback that stays inside the fiction.',
    meta: ['Unity', 'UX systems', 'Prototyping'],
    sections: [
      {
        id: 'animation',
        title: 'Animation',
        eyebrow: 'Motion as information',
        summary:
          'Every movement explains a change: where an element came from, what can be touched and what has just happened.',
        body: [
          'Interface motion starts with function. Short transitions keep context between states, while scale and opacity establish hierarchy without interrupting play.',
          'The system is designed to remain responsive when the player changes direction mid-action. Animations can be interrupted and always resolve into the newest state.',
        ],
        points: ['Interruptible state transitions', 'One motion language across screens', 'Reduced-motion fallback'],
      },
      {
        id: '3d-ui',
        title: '3D UI',
        eyebrow: 'Screens with a physical address',
        summary:
          'Menus are treated as objects in space, with distance, lighting and scale considered before decoration.',
        body: [
          'The interface follows the same perspective rules as the environment. Important information stays legible at the expected viewing distance and never depends on bloom alone.',
          'Prototype passes compare world-space panels, projected labels and diegetic controls before a visual direction is locked.',
        ],
        points: ['Distance-based readability', 'World-space composition', 'Lighting-safe contrast'],
      },
      {
        id: 'interactivity',
        title: 'Interactivity',
        eyebrow: 'Feedback before explanation',
        summary:
          'Hover, focus and press states make the next action visible before the player has to think about it.',
        body: [
          'Each interactive surface communicates three moments: availability, intention and confirmation. The response remains subtle enough to preserve the atmosphere of the scene.',
          'Mouse, keyboard and controller inputs share the same state model, so the interface feels consistent instead of behaving like separate implementations.',
        ],
        points: ['Clear hover and focus states', 'Tactile press response', 'Input-agnostic state model'],
      },
    ],
  },
  {
    id: 'gameplay',
    label: 'Gameplay',
    index: '02',
    title: 'Tension built from small decisions',
    description:
      'Notes on player rhythm, environmental interaction and the quiet systems that hold a level together.',
    meta: ['Game design', 'Unity', 'Iteration'],
    sections: [
      {
        id: 'player-loop',
        title: 'Player loop',
        eyebrow: 'A readable rhythm',
        summary: 'Observation, choice and consequence form a loop that can expand without becoming noisy.',
        body: [
          'The core loop is deliberately compact. The player reads the space, commits to a route and learns from a consequence before the next decision arrives.',
          'New mechanics are measured against that rhythm. If an action does not sharpen a decision or reveal character, it stays outside the main loop.',
        ],
        points: ['Observe → choose → react', 'Low mechanical noise', 'Consequences visible in the world'],
      },
      {
        id: 'movement',
        title: 'Movement',
        eyebrow: 'Weight without friction',
        summary: 'Movement is tuned to feel grounded while preserving immediate control in narrow spaces.',
        body: [
          'Acceleration, camera response and collision recovery are tuned together. The goal is not simulation, but a consistent sense of mass.',
          'Traversal tests use the same small set of spaces so changes can be compared quickly instead of judged from memory.',
        ],
        points: ['Predictable acceleration', 'Stable camera response', 'Fast recovery at obstacles'],
      },
      {
        id: 'interaction',
        title: 'Interaction',
        eyebrow: 'The world answers back',
        summary: 'Objects advertise their possibilities through placement, sound and a restrained layer of UI.',
        body: [
          'Interaction cues begin in the environment. Interface prompts support the scene only when material, animation and sound cannot communicate enough.',
          'A shared interaction contract keeps doors, pickups and custom sequences predictable for both designers and players.',
        ],
        points: ['Environment-first affordances', 'Shared interaction contract', 'Layered audio feedback'],
      },
    ],
  },
  {
    id: '3d',
    label: '3D',
    index: '03',
    title: 'Places shaped around a feeling',
    description:
      'A visual development log covering composition, modular environments and real-time performance.',
    meta: ['Blender', 'Unity', 'Lighting'],
    sections: [
      {
        id: 'visual-language',
        title: 'Visual language',
        eyebrow: 'Rules before assets',
        summary: 'Shape, value and material rules keep the world coherent as production grows.',
        body: [
          'A small visual grammar is defined before detailed assets are made. Silhouette and contrast carry the scene first; surface detail arrives later.',
          'Reference boards are translated into measurable constraints so the direction can survive implementation, not only presentation.',
        ],
        points: ['Silhouette-led composition', 'Controlled value range', 'Reusable material rules'],
      },
      {
        id: 'environment',
        title: 'Environment',
        eyebrow: 'Modular, not repetitive',
        summary: 'Reusable parts create a production system while hero details preserve the identity of each place.',
        body: [
          'Environment kits are built around meaningful junctions rather than isolated pieces. Corners, thresholds and vertical breaks provide the most useful variation.',
          'Composition passes happen in engine so lighting, navigation and storytelling evolve together.',
        ],
        points: ['Junction-based modular kits', 'In-engine composition', 'Narrative detail passes'],
      },
      {
        id: 'optimization',
        title: 'Optimization',
        eyebrow: 'Performance as a design constraint',
        summary: 'Budgets are made visible early, before technical limits can force a late visual compromise.',
        body: [
          'Geometry, material and lighting budgets live beside the art direction. Profiling begins with the first representative room, not the final build.',
          'Optimization choices protect the focal point of a scene and reduce detail where it is least likely to support the experience.',
        ],
        points: ['Representative scene profiling', 'Visible content budgets', 'Perceptual detail priority'],
      },
    ],
  },
  {
    id: 'systems',
    label: 'Systems',
    index: '04',
    title: 'Tools that keep iteration cheap',
    description:
      'Technical notes on modular architecture, editor tooling and making complex behaviour easy to inspect.',
    meta: ['C#', 'Architecture', 'Tooling'],
    sections: [
      {
        id: 'architecture',
        title: 'Architecture',
        eyebrow: 'Small, explicit contracts',
        summary: 'Systems communicate through narrow interfaces so individual parts remain replaceable and testable.',
        body: [
          'Dependencies point toward stable contracts. Game-specific behaviour stays at the edge, leaving shared systems small enough to understand in one sitting.',
          'State is made observable during development, reducing the time between noticing a problem and locating its source.',
        ],
        points: ['Narrow public interfaces', 'Observable state', 'Replaceable implementations'],
      },
      {
        id: 'tools',
        title: 'Tools',
        eyebrow: 'Authoring at the speed of thought',
        summary: 'Editor utilities remove repeated setup and make the correct configuration the easiest one.',
        body: [
          'Tools are built around the actual authoring sequence, with useful defaults and immediate feedback instead of long configuration forms.',
          'Validation stays close to the edited object so errors can be corrected before they spread into a scene or build.',
        ],
        points: ['Useful defaults', 'Inline validation', 'Batch-safe workflows'],
      },
      {
        id: 'testing',
        title: 'Testing',
        eyebrow: 'Confidence for rapid change',
        summary: 'Focused automated checks protect stable rules while playtests judge the experience around them.',
        body: [
          'Deterministic logic is covered at the system boundary. Higher-level checks target the few flows that would be expensive to verify manually after every change.',
          'Debug views expose decisions in real time, turning play sessions into useful evidence instead of guesswork.',
        ],
        points: ['Boundary-level tests', 'Critical-flow checks', 'Runtime debug views'],
      },
    ],
  },
]

export default function PortfolioPage() {
  const [activeCaseId, setActiveCaseId] = useState(portfolioCases[0].id)
  const [activeSectionId, setActiveSectionId] = useState(portfolioCases[0].sections[0].id)
  const articleRef = useRef<HTMLDivElement>(null)

  const activeCase = useMemo(
    () => portfolioCases.find((item) => item.id === activeCaseId) ?? portfolioCases[0],
    [activeCaseId],
  )

  useEffect(() => {
    const root = articleRef.current
    if (!root) return

    const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-portfolio-section]'))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target.id) setActiveSectionId(visible.target.id)
      },
      { root, rootMargin: '-12% 0px -62% 0px', threshold: [0, 0.2, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [activeCaseId])

  function selectCase(nextCase: PortfolioCase) {
    setActiveCaseId(nextCase.id)
    setActiveSectionId(nextCase.sections[0].id)
    articleRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function selectSection(sectionId: string) {
    setActiveSectionId(sectionId)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className={styles.page}>
      <section className={styles.intro} aria-labelledby="portfolio-title">
        <p className={styles.kicker}>Selected practice / 2024—2026</p>
        <div className={styles.introGrid}>
          <h1 id="portfolio-title" className={styles.title}>
            Working notes,
            <br /> not a highlight reel.
          </h1>
          <p className={styles.lede}>
            Four connected views into how I design, prototype and build interactive work.
            Choose a discipline, then move through its case notes.
          </p>
        </div>
      </section>

      <nav className={styles.caseTabs} aria-label="Portfolio disciplines">
        <div className={styles.caseTabsInner} role="tablist" aria-label="Portfolio pages">
          {portfolioCases.map((item) => {
            const isActive = item.id === activeCase.id

            return (
              <button
                key={item.id}
                id={`portfolio-tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="portfolio-article"
                className={`${styles.caseTab} ${isActive ? styles.caseTabActive : ''}`}
                onClick={() => selectCase(item)}
              >
                <span className={styles.tabIndex}>{item.index}</span>
                <span>{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      <section className={styles.workspace}>
        <aside className={styles.toc} aria-label={`${activeCase.label} contents`}>
          <div className={styles.tocHeading}>
            <span>Contents</span>
            <span>{activeCase.index}</span>
          </div>
          <nav className={styles.tocList} aria-label="Article sections">
            {activeCase.sections.map((section, index) => {
              const isActive = section.id === activeSectionId

              return (
                <button
                  key={section.id}
                  type="button"
                  className={`${styles.tocButton} ${isActive ? styles.tocButtonActive : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => selectSection(section.id)}
                >
                  <span className={styles.tocIndex}>0{index + 1}</span>
                  <span>{section.title}</span>
                </button>
              )
            })}
          </nav>
          <p className={styles.tocHint}>Select a section or scroll the document.</p>
        </aside>

        <div
          key={activeCase.id}
          id="portfolio-article"
          ref={articleRef}
          className={styles.article}
          role="tabpanel"
          aria-label={`${activeCase.label} portfolio notes`}
          aria-labelledby={`portfolio-tab-${activeCase.id}`}
          tabIndex={0}
        >
          <header className={styles.articleHeader}>
            <div className={styles.articleHeaderTopline}>
              <span>Case file {activeCase.index}</span>
              <span>Under Alyx / Portfolio</span>
            </div>
            <h2>{activeCase.title}</h2>
            <p>{activeCase.description}</p>
            <ul className={styles.meta} aria-label="Tools and disciplines">
              {activeCase.meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </header>

          {activeCase.sections.map((section, sectionIndex) => (
            <section
              key={section.id}
              id={section.id}
              className={styles.articleSection}
              data-portfolio-section
            >
              <div className={styles.sectionNumber}>0{sectionIndex + 1}</div>
              <div className={styles.sectionContent}>
                <p className={styles.sectionEyebrow}>{section.eyebrow}</p>
                <h3>{section.title}</h3>
                <p className={styles.sectionSummary}>{section.summary}</p>

                <div className={styles.sectionBody}>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className={styles.principles}>
                  <p>Working principles</p>
                  <ol>
                    {section.points.map((point, index) => (
                      <li key={point}>
                        <span>0{index + 1}</span>
                        {point}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          ))}

          <footer className={styles.articleFooter}>
            <span>End of case file</span>
            <button type="button" onClick={() => articleRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}>
              Back to top ↑
            </button>
          </footer>
        </div>
      </section>
    </main>
  )
}
