import React, { useState } from 'react';
import './ProjectCard.css';

function ProjectCard({ title, description, fullDescription, image, technologies, externalLink }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`project-card ${expanded ? 'expanded' : ''}`}>
      <div className="project-image-container">
        {image ? (
          <img src={image} alt={title} className="project-image" />
        ) : (
          <div className="project-image-placeholder">📷</div>
        )}
      </div>
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        
        {expanded && (
          <div className="project-details">
            {fullDescription && <p className="project-full-description">{fullDescription}</p>}
            {externalLink && (
              <a 
                href={externalLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="read-more-link"
              >
                Read more...
              </a>
            )}
            {technologies && (
              <div className="project-technologies">
                <h4>Technologies:</h4>
                <div className="tech-tags">
                  {technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        <button 
          className="expand-button"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show Less' : 'Read More'}
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;

