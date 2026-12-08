import Section from "../Section/Section";
import SectionHead from "../SectionHead/SectionHead";
import { site } from "../../lib/site";
import { about, experience, education, skills } from "../../lib/resume";
import styles from "./About.module.scss";

const DownloadIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 4v12 M6 11l6 6 6-6 M5 20h14" />
  </svg>
);

// One résumé line: dates in the left column, details on the right.
const Row = ({ when, children }) => (
  <div className={styles.row}>
    <span className={styles.when}>{when}</span>
    <div className={styles.what}>{children}</div>
  </div>
);

export const AboutIntro = () => (
  <Section className={styles.intro}>
    <div className={styles.introText}>
      <h1 className={styles.title}>About</h1>
      <div className={styles.copy}>
        <p>{about.intro}</p>
        <p className={styles.muted}>{about.more}</p>
      </div>
    </div>
    <img
      className={styles.portrait}
      src={about.portrait}
      alt={`Portrait of ${site.name}`}
      width="808"
      height="1088"
    />
  </Section>
);

export const Experience = () => (
  <Section aria-labelledby="resume" className={styles.block}>
    <div className={styles.resumeHead}>
      <h2 id="resume" className={styles.h2}>
        Résumé
      </h2>
      <a className={styles.download} href={site.resume} download="Hrak_Torousian_Resume.pdf">
        <DownloadIcon />
        Download PDF
      </a>
    </div>
    <h3 className={styles.label}>Experience</h3>
    {experience.map((job) => (
      <Row key={`${job.org}-${job.when}`} when={job.when}>
        <span className={styles.role}>{job.title}</span>
        <span className={styles.org}>{job.org}</span>
        <ul className={styles.points}>
          {job.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </Row>
    ))}
  </Section>
);

export const Education = () => (
  <Section aria-labelledby="education" className={styles.block}>
    <h3 id="education" className={styles.label}>
      Education
    </h3>
    {education.map((e) => (
      <Row key={e.title} when={e.when}>
        <span className={styles.role}>{e.title}</span>
        <span className={styles.org}>{e.org}</span>
      </Row>
    ))}
  </Section>
);

export const Skills = () => (
  <Section aria-labelledby="skills" className={`${styles.block} ${styles.last}`}>
    <h3 id="skills" className={styles.label}>
      Skills
    </h3>
    {skills.map((s) => (
      <Row key={s.group} when={s.group}>
        <ul className={styles.chips}>
          {s.items.map((i) => (
            <li key={i} className={styles.chip}>
              {i}
            </li>
          ))}
        </ul>
      </Row>
    ))}
  </Section>
);
