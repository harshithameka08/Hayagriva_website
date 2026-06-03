import React, { useEffect } from 'react';
import ProjectsHero from '../components/projects/ProjectsHero';
import Projects from '../components/Projects';
import CTA from '../components/CTA';

const ProjectsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <ProjectsHero />
      <Projects />
      <CTA />
    </main>
  );
};

export default ProjectsPage;
