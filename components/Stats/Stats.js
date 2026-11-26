import { useEffect, useRef, useState } from "react";
import Section from "../Section/Section";
import styles from "./Stats.module.scss";

const DURATION = 1400;

// Counts from 0 up to `value` the first time the row scrolls into view.
// Server render and no-JS visitors see the final number.
const Counter = ({ value, suffix }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduced || !("IntersectionObserver" in window)) return;

    setShown(0);
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / DURATION, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setShown(Math.round(eased * value));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className={styles.value}>
      {shown}
      {suffix}
    </span>
  );
};

const Stats = ({ items }) => {
  const ready = items.length > 0 && items.every((s) => typeof s.value === "number");
  if (!ready) return null;

  return (
    <Section className={styles.stats}>
      {items.map((s) => (
        <div key={s.label} className={styles.stat}>
          <Counter value={s.value} suffix={s.suffix} />
          <span className={styles.label}>{s.label}</span>
        </div>
      ))}
    </Section>
  );
};

export default Stats;
