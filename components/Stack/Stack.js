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

// A strip of tools that drifts sideways forever; the list is drawn twice so
// the loop has no seam. Hover pauses it; reduced motion stops it.
const Stack = ({ items }) => (
  <Section aria-labelledby="stack" className={styles.section}>
    <SectionHead id="stack" title="Stack" note="What I build with" />
    <div className={styles.marquee}>
      <div className={styles.track}>
        <Chips items={items} />
        <Chips items={items} hidden />
      </div>
    </div>
  </Section>
);

export default Stack;
