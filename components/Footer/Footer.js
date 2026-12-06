import Section from "../Section/Section";
import { site } from "../../lib/site";
import styles from "./Footer.module.scss";

const Footer = () => (
  <Section as="footer" bordered={false} className={styles.inner}>
    <span>
      © {new Date().getFullYear()} {site.name}
    </span>
    <span>Built with Next.js, hosted on Vercel</span>
  </Section>
);

export default Footer;
