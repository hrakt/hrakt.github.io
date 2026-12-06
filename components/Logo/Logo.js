import styles from "./Logo.module.scss";

// Bracket wordmark: [h] that opens to [hrak.dev] when its link is hovered
// or focused.
const Logo = ({ className }) => (
  <span className={[styles.mark, className].filter(Boolean).join(" ")}>
    <span className={styles.bracket}>[</span>
    <span>h</span>
    <span className={styles.rest}>
      <span className={styles.restInner}>rak.dev</span>
    </span>
    <span className={styles.bracket}>]</span>
  </span>
);

export default Logo;
