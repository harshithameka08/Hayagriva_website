import React, { useEffect, useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Maximize2, Clock, CalendarDays, User, Play, X } from 'lucide-react';
import { projectsData } from '../data/projectsData';
import CTA from '../components/CTA';
import './ProjectDetailsPage.css';

const ProjectDetailsPage = () => {
  const { projectSlug } = useParams();
  const project = projectsData.find(p => p.slug === projectSlug);
  const [demoVideo, setDemoVideo] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectSlug]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <main className="project-details-page">

      {/* Hero Banner */}
      <section className="pd-hero" style={{ backgroundImage: `linear-gradient(to bottom, rgba(17,24,39,0.45), rgba(17,24,39,0.75)), url(${project.image})` }}>
        <div className="container">
          <motion.div
            className="pd-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Link to="/projects" className="pd-back-btn">
              <ArrowLeft size={16} /> Back to Projects
            </Link>
            <span className="pd-hero-tag">{project.category}</span>
            <h1 className="pd-hero-title">{project.title}</h1>
            <p className="pd-hero-subtitle">{project.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Project Specs Bar */}
      <section className="pd-specs-bar">
        <div className="container">
          <motion.div
            className="pd-specs-grid"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="pd-spec-item">
              <MapPin size={20} />
              <div>
                <span className="spec-label">Location</span>
                <span className="spec-value">{project.location}</span>
              </div>
            </div>
            <div className="pd-spec-item">
              <Maximize2 size={20} />
              <div>
                <span className="spec-label">Area</span>
                <span className="spec-value">{project.area}</span>
              </div>
            </div>
            <div className="pd-spec-item">
              <Clock size={20} />
              <div>
                <span className="spec-label">Duration</span>
                <span className="spec-value">{project.duration}</span>
              </div>
            </div>
            <div className="pd-spec-item">
              <CalendarDays size={20} />
              <div>
                <span className="spec-label">Year</span>
                <span className="spec-value">{project.year}</span>
              </div>
            </div>
            <div className="pd-spec-item">
              <User size={20} />
              <div>
                <span className="spec-label">Client</span>
                <span className="spec-value">{project.client}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="pd-other-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag">MORE WORK</span>
            <h2 className="section-title">Other Projects</h2>
          </motion.div>

          <div className="pd-other-grid">
            {projectsData
              .filter(p => p.id !== project.id)
              .slice(0, 3)
              .map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="pd-other-card">
                    <div 
                      className="pd-other-video-container"
                      onClick={() => setDemoVideo(p.video)}
                      style={{ cursor: 'pointer' }}
                    >
                      {!p.video.includes('youtube.com') && !p.video.includes('youtu.be') ? (
                        <video 
                          src={p.video} 
                          poster={p.image}
                          autoPlay 
                          loop 
                          muted 
                          playsInline 
                          className="pd-other-video" 
                        />
                      ) : (
                        <img 
                          src={p.image} 
                          alt={p.title} 
                          className="pd-other-video" 
                          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                        />
                      )}
                      <div className="pd-video-play-btn">
                        <Play size={20} fill="currentColor" />
                      </div>
                    </div>
                    <Link to={`/projects/${p.slug}`} className="pd-other-info">
                      <span className="pd-other-cat">{p.category}</span>
                      <h3 className="pd-other-title">{p.title}</h3>
                    </Link>
                  </div>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      {/* Video Modal Popup */}
      {demoVideo && (
        <div className="pd-video-modal-backdrop" onClick={() => setDemoVideo(null)}>
          <div className="pd-video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="pd-video-modal-close" onClick={() => setDemoVideo(null)}>
              <X size={24} />
            </button>
            {demoVideo.includes('youtube.com') || demoVideo.includes('youtu.be') || demoVideo.includes('youtube/embed') ? (
              <iframe
                src={`${demoVideo}?autoplay=1&mute=0`}
                title="YouTube Video Player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="pd-video-modal-player"
                style={{ border: 'none', width: '100%', height: '100%' }}
              />
            ) : (
              <video 
                src={demoVideo} 
                autoPlay 
                controls 
                className="pd-video-modal-player"
              />
            )}
          </div>
        </div>
      )}

      <CTA
        title="Ready To Transform Your Space?"
        description="Whether you have a clear vision or need expert guidance, we are here to craft an environment that reflects your unique style."
        primaryButtonText="Start Your Project"
      />
    </main>
  );
};

export default ProjectDetailsPage;
