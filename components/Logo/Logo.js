import styles from "./Logo.module.scss";

// Bracket wordmark: [h] that opens to [hrak.dev] on hover or focus.
// `intro` plays the open-and-close once on page load.
const Logo = ({ intro = false, className }) => (
  <span className={[styles.mark, intro && styles.intro, className].filter(Boolean).join(" ")}>
    <span className={styles.bracket}>[</span>
    <span>h</span>
    <span className={styles.rest}>
      <span className={styles.restInner}>rak.dev</span>
    </span>
    <span className={styles.bracket}>]</span>
  </span>
);

export default Logo;
