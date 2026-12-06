import Section from "../Section/Section";
import SectionHead from "../SectionHead/SectionHead";
import styles from "./ClientWork.module.scss";

const ClientWork = ({ items }) => (
  <Section aria-labelledby="clients" className={styles.section}>
    <SectionHead id="clients" title="Client work" note="Built with agencies and teams" />
    <div className={styles.grid}>
      {items.map((c) => (
        <article key={c.title} className={styles.card}>
          <div className={styles.frame}>
            <img className={styles.shot} src={c.image} alt={c.alt} loading="lazy" />
          </div>
          <div className={styles.meta}>
            <h3 className={styles.title}>{c.title}</h3>
            <span className={styles.type}>{c.type}</span>
          </div>
          <p className={styles.desc}>{c.description}</p>
        </article>
      ))}
    </div>
  </Section>
);

export default ClientWork;
