import styles from "./SectionHead.module.scss";

// Section title on the left, a short grey note on the right.
const SectionHead = ({ id, title, note }) => (
  <div className={styles.head}>
    <h2 id={id} className={styles.title}>
      {title}
    </h2>
    {note && <span className={styles.note}>{note}</span>}
  </div>
);

export default SectionHead;
