import Contributions from '../components/Contributions';
import ProjectCard from '../components/ProjectCard';
import contributions from './api/contributions.json';
import { getProjects } from './api/projects';
import styles from '../styles/ProjectsPage.module.css';

const ProjectsPage = ({ projects, contributions }) => {
  return (
    <>
      <h3>Stuff I've Built So Far</h3>
      <div className={styles.container}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <Contributions contributions={contributions} />
    </>
  );
};

export async function getStaticProps() {
  const projects = getProjects();

  return {
    props: { title: 'Projects', projects, contributions },
  };
}

export default ProjectsPage;
