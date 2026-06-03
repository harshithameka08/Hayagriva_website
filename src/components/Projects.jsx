import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';



const projectData = [
  { id: 1, category: 'Commercial', image: '/images/about_interior_1_1780385035171.png', title: 'Modern Office Lounge' },
  { id: 2, category: 'Living Room', image: '/images/about_interior_2_1780385050253.png', title: 'Minimalist Living Space' },
  { id: 3, category: 'Kitchen', image: '/images/about_interior_3_1780385064092.png', title: 'Contemporary Kitchen' },
  { id: 4, category: 'Bedroom', image: '/images/about_interior_4_1780385081065.png', title: 'Cozy Master Bedroom' },
  { id: 5, category: 'Commercial', image: '/images/project_retail.png', title: 'Boutique Retail Store' },
  { id: 6, category: 'Office', image: '/images/project_office.png', title: 'Executive Workspace' },
];

const categories = ['All', 'Living Room', 'Bedroom', 'Kitchen', 'Office', 'Commercial'];

const Projects = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProjects = activeTab === 'All' 
    ? projectData 
    : projectData.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="projects">
      <div className="container">
        
        <motion.div 
          className="projects-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <div>
            <span className="section-tag">OUR PORTFOLIO</span>
            <h2 className="section-title">Featured Projects</h2>
          </div>
          
          <div className="project-filters">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-btn ${activeTab === cat ? 'active' : ''}`}
                onClick={() => setActiveTab(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(project => (
              <motion.div 
                key={project.id} 
                className="project-card" 
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
              >
              <div className="project-image-wrapper">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-info">
                    <span className="project-category">{project.category}</span>
                    <h3 className="project-title">{project.title}</h3>
                  </div>
                </div>
              </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
