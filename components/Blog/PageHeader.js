import Link from "next/link";
import Section from "../Section/Section";
import styles from "./Blog.module.scss";

// Back link + two-line title, shared by the blog list and posts. The site
// header (logo, nav) comes from the layout.
const PageHeader = ({ backHref, backLabel, title, subtitle }) => (
  <Section className={styles.header}>
    <Link href={backHref} className={styles.back}>
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M19 12H5 M11 6l-6 6 6 6" />
      </svg>
      {backLabel}
    </Link>
    <div className={styles.titles}>
      <h1 className={styles.title}>{title}</h1>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  </Section>
);

export default PageHeader;
