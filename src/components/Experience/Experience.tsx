import type { ExperienceEntry, Language } from '../../content/types'
import { SectionTitle } from '../SectionTitle/SectionTitle'

import styles from './Experience.module.css'

interface ExperienceProps {
  title: string
  experience: ExperienceEntry[]
  language: Language
}

export const Experience = ({ title, experience, language }: ExperienceProps) => {
  return (
    <section className={styles.experience} id="experience">
      <SectionTitle title={title} />

      <div className={styles.entries}>
        {experience.map((entry) => (
          <article className={styles.entry} key={entry.id}>
            <header className={styles.entryHeader}>
              <h3 className={styles.entryTitle}>
                {entry.role[language]} ·{' '}
                <a
                  className={styles.companyLink}
                  href={entry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{entry.company}</span>
                  <span className={styles.linkArrow} aria-hidden="true">
                    ↗
                  </span>
                </a>
              </h3>

              <p className={styles.period}>{entry.period[language]}</p>
            </header>

            <div className={styles.description}>
              {entry.description[language].map((paragraph) => (
                <p className={styles.paragraph} key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
