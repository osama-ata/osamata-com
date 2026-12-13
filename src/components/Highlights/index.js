import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import ProjectCards from '../ProjectCards';
import projects from '../../data/projects.json';
import styles from './styles.module.css';

const experience = [
  ['Shuqaiq-4 SWRO plant', '400 MLD desalination, over SAR 1.5 billion'],
  ['The Red Sea Project', 'Shaura Bridge, marine jetties and coastal village land raising'],
  ['NEOM', 'Green hydrogen jetty (EPC) and running tunnels, Lots 4 and 5'],
  ['Rural sanitation, Egypt', 'World Bank-funded programme, 17 infrastructure contracts'],
];

const posts = [
  ['Handling an EOT claim under FIDIC 2017', '/blog/EOT-claim-fidic'],
  ['What is the Water Purchase Agreement in PPP projects?', '/blog/ppp/water-purchase-agreement-WPA'],
];

export default function Highlights() {
  return (
    <>
      <section className={styles.section} aria-labelledby="featured-heading">
        <div className="container">
          <Heading as="h2" id="featured-heading">Featured projects</Heading>
          <ProjectCards projects={projects.filter((p) => p.featured)} headingLevel="h3" />
          <Link to="/projects">All projects →</Link>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="experience-heading">
        <div className="container">
          <Heading as="h2" id="experience-heading">Selected project experience</Heading>
          <dl className={styles.list}>
            {experience.map(([name, detail]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
          <Link to="/cv">Full CV →</Link>
        </div>
      </section>
      <section className={styles.section} aria-labelledby="writing-heading">
        <div className="container">
          <Heading as="h2" id="writing-heading">Writing</Heading>
          <ul>
            {posts.map(([title, to]) => (
              <li key={to}><Link to={to}>{title}</Link></li>
            ))}
          </ul>
          <Link to="/blog">All posts →</Link>
        </div>
      </section>
    </>
  );
}
