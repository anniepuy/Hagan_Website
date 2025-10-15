import React from 'react';
import ProjectCard from '../components/ProjectCard';
import './Home.css';

function Home() {
  const projects = [
    {
      title: "Testing Apache Superset",
      description: "Developed a simple website to test embedding Apache superset visualizations.",
      fullDescription: "As a data analyst, I've used both Tableau and Power BI, but I wanted to try a lower-cost visualization tool. Apache Superset fit the requirement. The main goal of this project was to test: (1) The intuitiveness of Apache Superset's UI/UX, and (2) The embedding capability of Superset visualizations in a web application.",
      externalLink: "https://annhagan.substack.com/p/testing-apache-superset",
      image: "/images/SupersetScreenshot.png",
      technologies: ["React", "Apache Superset", "Docker"]
    },
    {
      title: "Project Two",
      description: "A brief overview of your second innovative project.",
      fullDescription: "Dive deep into the details of this project. Talk about what inspired you to build it, the technical decisions you made, and how it has evolved over time. Share metrics, user feedback, or any achievements related to this project.",
      image: "/images/project2.jpg",
      technologies: ["Python", "Django", "PostgreSQL"]
    },
    {
      title: "Project Three",
      description: "A brief overview of your third exciting project.",
      fullDescription: "Describe the full scope of this project, including its goals, implementation details, and outcomes. Mention any collaborations, open-source contributions, or lessons learned that would be valuable to share with visitors.",
      image: "/images/project3.jpg",
      technologies: ["JavaScript", "Express", "MySQL"]
    }
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Hi, I'm Ann Hagan</h1>
          <p className="hero-subtitle">Developer | Creator | Problem Solver</p>
          <p className="hero-description">
            Welcome to my portfolio! I'm passionate about building innovative solutions
            and creating meaningful digital experiences. Below you'll find some of my
            featured projects. Feel free to explore and learn more about my work.
          </p>
        </div>
      </section>

      <section className="projects-section">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              fullDescription={project.fullDescription}
              image={project.image}
              technologies={project.technologies}
              externalLink={project.externalLink}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;

