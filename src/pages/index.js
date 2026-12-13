import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import Layout from '@theme/Layout';
import Highlights from '../components/Highlights';
import ProofSection from '../components/ProofSection';
import SEOComp from '../components/SEOComp';

import Heading from '@theme/Heading';
import styles from './index.module.css';


function HomepageHeader() {
  return (
    <header className={styles.heroBanner}>
      <div className={clsx('container', styles.heroInner)}>
        <img className={styles.heroPhoto} src="/img/osama-ata.jpg" alt="Osama Ata" width="128" height="128" />
        <Heading as="h1" className={styles.heroTitle}>Osama Ata</Heading>
        <p className={styles.heroSubtitle}>
          Contracts manager who builds AI and openBIM tools for construction.
          MCIArb, working on infrastructure and water projects in Saudi Arabia and Egypt.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/projects">Projects</Link>
          <Link className="button button--secondary button--lg" to="/cv">CV</Link>
          <Link className="button button--secondary button--lg" to="/services">Contact</Link>
        </div>
      </div>
    </header>
  );
}


export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      description={`${siteConfig.tagline}`}>
      <SEOComp />

      <HomepageHeader />

      <main>
        <Highlights />
        <ProofSection />
      </main>
    </Layout>
  );
}
