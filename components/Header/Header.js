import Link from "next/link";
import { useRouter } from "next/router";
import Section from "../Section/Section";
import Logo from "../Logo/Logo";
import { site } from "../../lib/site";
import styles from "./Header.module.scss";

const NavLink = ({ href, children }) => {
  const { pathname } = useRouter();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      className={active ? styles.active : undefined}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
};

const Header = () => (
  <Section as="header" className={styles.header}>
    <Link href="/" className={styles.home} aria-label={`${site.name}, home`}>
      <Logo />
    </Link>
    <nav className={styles.nav}>
      <NavLink href="/about">About</NavLink>
      <NavLink href="/blog">Writing</NavLink>
      <a href={site.resume} download="Hrak_Torousian_Resume.pdf">
        Résumé
      </a>
    </nav>
  </Section>
);

export default Header;
