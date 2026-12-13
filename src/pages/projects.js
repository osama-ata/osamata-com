import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import ProjectCards from '../components/ProjectCards';
import projects from '../data/projects.json';

export default function Projects() {
  return (
    <Layout
      title="Projects"
      description="Open-source AI, knowledge-graph and openBIM tools for construction, by Osama Ata.">
      <main className="container margin-vert--xl">
        <Heading as="h1">Projects</Heading>
        <p className="margin-bottom--lg">
          Tools I build at the meeting point of construction contracts, project controls and AI.
        </p>
        <ProjectCards projects={projects} />
      </main>
    </Layout>
  );
}
