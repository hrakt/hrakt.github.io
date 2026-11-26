import Link from "next/link";
import Section from "../Section/Section";
import Logo from "../Logo/Logo";
import { site } from "../../lib/site";
import styles from "./Hero.module.scss";

const Hero = () => (
  <Section className={styles.hero}>
    <Link href="/" className={styles.logo} aria-label={`${site.name}, home`}>
      <Logo size={40} />
    </Link>

    <div className={styles.intro}>
      <h1 className={styles.line}>Hello, I&rsquo;m Hrak.</h1>
      <p className={`${styles.line} ${styles.muted}`}>
        I&rsquo;m a <em>full&#8209;stack</em> developer building for the web.
      </p>
    </div>

    <div className={styles.pill}>
      <a className={styles.chat} href={`mailto:${site.email}`}>
        Let&rsquo;s chat
      </a>
      <a className={styles.resume} href={site.resume} download>
        <span>Résumé</span>
        <span className={styles.resumeSub}>Download .docx</span>
      </a>
    </div>
  </Section>
);

export default Hero;
