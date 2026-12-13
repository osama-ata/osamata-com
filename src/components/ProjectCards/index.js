import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function ProjectCards({projects, headingLevel = 'h2'}) {
  return (
    <div className="row">
      {projects.map((p) => (
        <div key={p.name} className="col col--4 margin-bottom--lg">
          <article className={styles.card}>
            <Heading as={headingLevel} className={styles.title}>{p.name}</Heading>
            <p className={styles.problem}>{p.problem}</p>
            <p>{p.built}</p>
            <Link className={styles.link} to={p.url}>{p.linkLabel} →</Link>
          </article>
        </div>
      ))}
    </div>
  );
}
