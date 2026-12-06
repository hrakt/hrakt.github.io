import { useState } from "react";
import Section from "../Section/Section";
import SectionHead from "../SectionHead/SectionHead";
import styles from "./Stack.module.scss";

const Chips = ({ items, hidden }) => (
  <ul className={styles.set} aria-hidden={hidden || undefined}>
    {items.map((s) => (
      <li key={s} className={styles.chip}>
        <i aria-hidden="true" />
        {s}
      </li>
    ))}
  </ul>
);

const PauseButton = ({ paused, onToggle }) => (
  <button
    type="button"
    className={styles.toggle}
    onClick={onToggle}
    aria-pressed={paused}
    aria-label={paused ? "Play the stack strip" : "Pause the stack strip"}
  >
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {paused ? <path d="M7 4.5v15l13-7.5z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}
    </svg>
  </button>
);

// A strip of tools that drifts sideways forever; the list is drawn twice so
// the loop has no seam. It pauses on hover, on keyboard focus, or with the
// button (for touch); reduced motion stops it.
const Stack = ({ items }) => {
  const [paused, setPaused] = useState(false);

  return (
    <Section aria-labelledby="stack" className={styles.section}>
      <SectionHead
        id="stack"
        title="Stack"
        note="What I build with"
        action={<PauseButton paused={paused} onToggle={() => setPaused((p) => !p)} />}
      />
      <div
        className={[styles.marquee, paused && styles.paused].filter(Boolean).join(" ")}
        tabIndex={0}
        aria-label="Tech stack"
      >
        <div className={styles.track}>
          <Chips items={items} />
          <Chips items={items} hidden />
        </div>
      </div>
    </Section>
  );
};

export default Stack;
