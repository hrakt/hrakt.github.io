import Link from "next/link";
import Section from "../Section/Section";
import Logo from "../Logo/Logo";
import { site } from "../../lib/site";
import styles from "./Footer.module.scss";

const Footer = () => (
  <Section as="footer" dark className={styles.inner}>
    <div className={styles.signoff}>
      <Logo size={32} />
      <p className={styles.thanks}>
        Thanks for coming by.
        <br />
        <span className={styles.muted}>See you around.</span>
      </p>
    </div>
    <p className={styles.meta}>
      ©{new Date().getFullYear()}
      <br />
      <Link href="/blog">Blog</Link> / {site.name}
    </p>
  </Section>
);

export default Footer;
