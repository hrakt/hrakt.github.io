import styles from "./Section.module.scss";

// One full-width band of the page. The inner column carries the framing
// lines; bordered bands also get a rule underneath with blue "+" marks
// where it meets the frame.
const Section = ({ as: Tag = "section", id, bordered = true, flush, className, children, ...rest }) => (
  <Tag
    id={id}
    className={[styles.section, bordered && styles.bordered].filter(Boolean).join(" ")}
    {...rest}
  >
    <div className={[styles.col, flush && styles.flush, className].filter(Boolean).join(" ")}>
      {children}
    </div>
  </Tag>
);

export default Section;
