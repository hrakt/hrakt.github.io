import Section from "../Section/Section";
import { site } from "../../lib/site";
import styles from "./Footer.module.scss";

const Footer = () => (
  <Section as="footer" bordered={false} className={styles.inner}>
    {/* The year can differ between a cached static page and the visitor's
        clock around New Year; that one-word difference is expected. */}
    <span suppressHydrationWarning>
      © {new Date().getFullYear()} {site.name}
    </span>
  </Section>
);

export default Footer;
