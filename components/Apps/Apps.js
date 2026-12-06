import Section from "../Section/Section";
import SectionHead from "../SectionHead/SectionHead";
import styles from "./Apps.module.scss";

const Arrow = () => (
  <svg
    className={styles.go}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7 M8 7h9v9" />
  </svg>
);

const AppRow = ({ app }) => {
  const body = (
    <>
      {app.icon ? (
        <img className={styles.icon} src={app.icon} alt="" />
      ) : (
        <span className={`${styles.icon} ${styles.placeholder}`} aria-hidden="true">
          [icon]
        </span>
      )}
      <span className={styles.text}>
        <span className={styles.name}>{app.name}</span>
        <span className={styles.desc}>{app.description}</span>
      </span>
      {app.href && <Arrow />}
    </>
  );

  return app.href ? (
    <a className={styles.row} href={app.href} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  ) : (
    <div className={styles.row}>{body}</div>
  );
};

const Apps = ({ items }) => (
  <Section aria-labelledby="apps" className={styles.section}>
    <SectionHead id="apps" title="Apps" note="Things I make on my own" />
    {items.map((app) => (
      <AppRow key={app.name} app={app} />
    ))}
  </Section>
);

export default Apps;
