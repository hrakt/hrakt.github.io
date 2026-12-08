import Link from "next/link";
import Section from "../Section/Section";
import SectionHead from "../SectionHead/SectionHead";
import { site } from "../../lib/site";
import styles from "./Contact.module.scss";

const ICONS = {
  email: "M3 6.5h18v11H3z M3 7l9 6.5L21 7",
  github:
    "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
  linkedin: "M4 4h16v16H4z M8 10.5V16 M8 7.6v.1 M12 16v-5.5 M12 13c0-1.6 1-2.5 2.2-2.5S16 11.2 16 13v3",
  dribbble:
    "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M3.6 9.5c5 .2 10.4-.6 14-4 M8 4c3.5 4.5 6 10 7.4 16 M3.4 13.5c4.6-2.4 10-3 17.4-1.2",
  resume: "M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6",
  blog: "M4 20h4L19 9l-4-4L4 16z M13.5 6.5l4 4",
};

const LinkTile = ({ link }) => {
  const body = (
    <>
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={ICONS[link.icon]} />
      </svg>
      <span className={styles.text}>
        <span className={styles.label}>{link.label}</span>
        <span className={styles.sub}>{link.sub}</span>
      </span>
    </>
  );

  if (link.href.startsWith("/") && !link.href.includes(".")) {
    return (
      <Link href={link.href} className={styles.tile}>
        {body}
      </Link>
    );
  }

  const external = link.href.startsWith("http");
  return (
    <a
      href={link.href}
      className={styles.tile}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...(link.icon === "resume" && { download: site.resumeFilename })}
    >
      {body}
    </a>
  );
};

const Contact = ({ links }) => (
  <Section aria-labelledby="contact-title" id="contact" className={styles.section}>
    <SectionHead id="contact-title" title="Get in touch" note="Say hi" />
    <div className={styles.grid}>
      {links.map((l) => (
        <LinkTile key={l.label} link={l} />
      ))}
    </div>
  </Section>
);

export default Contact;
