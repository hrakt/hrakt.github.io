import Link from "next/link";
import Section from "../Section/Section";
import Logo from "../Logo/Logo";
import { site } from "../../lib/site";
import styles from "./Header.module.scss";

const Header = ({ intro = false }) => (
  <Section as="header" className={styles.header}>
    <Link href="/" className={styles.home} aria-label={`${site.name}, home`}>
      <Logo intro={intro} />
    </Link>
    <nav className={styles.nav}>
      <Link href="/blog">Writing</Link>
      <a href={site.resume} download>
        Résumé
      </a>
    </nav>
  </Section>
);

export default Header;
