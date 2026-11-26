import styles from "./Section.module.scss";

// One full-width band of the page. The inner column carries the dashed
// guide lines that run down the whole site.
const Section = ({ as: Tag = "section", id, dark, bordered = true, flush, className, children }) => (
  <Tag
    id={id}
    className={[styles.section, dark && styles.dark, bordered && !dark && styles.bordered]
      .filter(Boolean)
      .join(" ")}
  >
    <div className={[styles.col, flush && styles.flush, className].filter(Boolean).join(" ")}>{children}</div>
  </Tag>
);

export default Section;
