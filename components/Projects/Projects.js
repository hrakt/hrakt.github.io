import Section from "../Section/Section";
import styles from "./Projects.module.scss";

const ProjectCard = ({ project }) => {
  const { title, type, href, image, alt, description } = project;
  const Tag = href ? "a" : "div";
  const linkProps = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Tag className={styles.card} {...linkProps}>
      <div className={styles.frame}>
        <img className={styles.shot} src={image} alt={alt} loading="lazy" />
      </div>
      <div className={styles.meta}>
        <h3 className={styles.title}>{title}</h3>
        <span className={styles.type}>{type}</span>
      </div>
      <p className={styles.description}>{description}</p>
    </Tag>
  );
};

const Projects = ({ items }) => (
  <Section id="projects" className={styles.projects}>
    <div className={styles.header}>
      <div className={styles.heading}>
        <h2 className={styles.h2}>Projects</h2>
        <p className={styles.sub}>Sites and apps I&rsquo;ve helped build.</p>
      </div>
      <span className={styles.count}>{String(items.length).padStart(2, "0")}</span>
    </div>
    <div className={styles.grid}>
      {items.map((p) => (
        <ProjectCard key={p.title} project={p} />
      ))}
    </div>
  </Section>
);

export default Projects;
