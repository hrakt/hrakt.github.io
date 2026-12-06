import "../styles/globals.css";
import { useEffect } from "react";
import { useRouter } from "next/router";
import localFont from "next/font/local";
import * as gtag from "../lib/gtag";
import { Analytics } from "@vercel/analytics/react";

// Self-hosted variable fonts (Latin subset, SIL Open Font License).
// next/font preloads them and builds size-matched fallbacks, so the big
// hero name doesn't jump when the real font arrives.
const hostGrotesk = localFont({
  src: "../styles/fonts/HostGrotesk-latin-var.woff2",
  weight: "400 800",
  display: "swap",
  fallback: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
});

const geistMono = localFont({
  src: "../styles/fonts/GeistMono-latin-var.woff2",
  weight: "500 600",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

const MyApp = ({ Component, pageProps }) => {
  const router = useRouter();
  useEffect(() => {
    const handleRouteChange = (url) => {
      gtag.pageview(url);
    };
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      <style jsx global>{`
        :root {
          --font-sans: ${hostGrotesk.style.fontFamily};
          --font-mono: ${geistMono.style.fontFamily};
        }
      `}</style>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
};

export default MyApp;
