import Head from "next/head";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { site } from "../lib/site";
import styles from "./Layout.module.scss";

// `intro` plays the page-load sequence: frame lines draw in, then the
// content fades up band by band.
const DefaultLayout = ({ children, title, description, intro = false }) => {
  const pageTitle = title ? `${title} — ${site.name}` : site.name;
  const pageDescription = description || `${site.name}, full-stack developer. ${site.tagline}`;

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <div className={[styles.page, intro && "page-intro"].filter(Boolean).join(" ")}>
        <div className={styles.frame} aria-hidden="true" />
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
    </>
  );
};

export default DefaultLayout;
