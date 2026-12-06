import styles from "./SectionHead.module.scss";

// Section title on the left; on the right a short grey note and/or a small
// control (e.g. a pause button).
const SectionHead = ({ id, title, note, action }) => (
  <div className={styles.head}>
    <h2 id={id} className={styles.title}>
      {title}
    </h2>
    {(note || action) && (
      <span className={styles.side}>
        {note && <span className={styles.note}>{note}</span>}
        {action}
      </span>
    )}
  </div>
);

export default SectionHead;
