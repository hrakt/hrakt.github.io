import Head from "next/head";
import Footer from "../components/Footer/Footer";
import { site } from "../lib/site";

const DefaultLayout = ({ children, title, description }) => {
  const pageTitle = title ? `${title} — ${site.name}` : site.name;
  const pageDescription =
    description || `${site.name} is a full-stack developer building for the web.`;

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
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default DefaultLayout;
