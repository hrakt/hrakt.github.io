import { useEffect, useRef, useState } from "react";
import Section from "../Section/Section";
import ContactDialog from "../ContactDialog/ContactDialog";
import { site, roles } from "../../lib/site";
import styles from "./Hero.module.scss";

const HOLD_MS = 2200;
const SLIDE_MS = 600;

// Titles slide up one at a time and loop. The first title is repeated at
// the end; once it slides in, the list snaps back to the top unseen.
const RoleRotator = ({ items }) => {
  const steps = items.length;
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    if (
      steps < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const id = setInterval(() => {
      setAnimate(true);
      setIndex((i) => i + 1);
    }, HOLD_MS + SLIDE_MS);
    return () => clearInterval(id);
  }, [steps]);

  useEffect(() => {
    // >= not ===: if a throttled timer ticks past the end, still wrap.
    if (index < steps) return;
    const id = setTimeout(() => {
      setAnimate(false);
      setIndex(0);
    }, SLIDE_MS);
    return () => clearTimeout(id);
  }, [index, steps]);

  return (
    <>
      <span className="sr-only">{items.join(", ")}.</span>
      <span className={styles.rot} aria-hidden="true">
        <span
          className={styles.rotInner}
          style={{
            transform: `translateY(${-index * 1.5}em)`,
            transition: animate
              ? `transform ${SLIDE_MS}ms cubic-bezier(0.7, 0, 0.2, 1)`
              : "none",
          }}
        >
          {[...items, items[0]].map((r, i) => (
            <span key={i}>
              {r}
              <i>.</i>
            </span>
          ))}
        </span>
      </span>
    </>
  );
};

const CopyEmail = ({ email }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      <button
        type="button"
        className={styles.copy}
        onClick={copy}
        aria-label={`Copy email address ${email}`}
      >
        {/* Both labels share one grid cell so the pill never changes width. */}
        <span className={styles.swap} aria-hidden="true">
          <span className={copied ? styles.off : undefined}>{email}</span>
          <span className={`${styles.done} ${copied ? "" : styles.off}`}>
            Copied
          </span>
        </span>
      </button>
      {/* Outside the button: a button's children aren't read as live text. */}
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </>
  );
};

const Hero = () => {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <Section className={styles.hero}>
      <div className={styles.intro}>
        <h1 className={styles.name}>{site.name}</h1>
        <div className={styles.lines}>
          <p className={styles.role}>
            <RoleRotator items={roles} />
          </p>
          <p className={styles.tagline}>{site.tagline}</p>
        </div>
      </div>

      <div className={styles.pill}>
        <button
          type="button"
          className={styles.chat}
          onClick={() => setChatOpen(true)}
          aria-haspopup="dialog"
        >
          Let&rsquo;s chat
        </button>
        <CopyEmail email={site.email} />
      </div>
      <ContactDialog open={chatOpen} onClose={() => setChatOpen(false)} />
    </Section>
  );
};

export default Hero;
