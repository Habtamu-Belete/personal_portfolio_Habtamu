import React from 'react';
import { projects } from '../utils/projectData';
import ProjectCard from '../components/ProjectCard';

// 1. በ assets ውስጥ ያለውን ቪዲዮ import አድርግ
import secondVideo from '../assets/video2.mp4'; 

const Projects = () => (
  <div className="page">
       <h2><u>Major Projects I Have Developed:-</u></h2>
    <div className="project-grid">
      <img src="/personal_portfolio_Habtamu/q.jpg" alt="Profile" style={{ width: '400px', borderRadius: '100px' }} />
      {projects.map(proj => (
        <ProjectCard key={proj.id} project={proj} />
      ))}
    </div>
    {/* የመጀመሪያው ቪዲዮ (ከ public ፎልደር) */}
    <div style={{ marginBottom: '30px', textAlign: 'center' }}>
      <h3><u>Project 1 (Public Assets Video)</u></h3>
      <video width="100%" height="auto" controls muted loop className="custom-video">
        <source src="/personal_portfolio_Habtamu/video3.mp4" type="video/mp4" />
        "Your browser does not support the video tag."
      </video>
    </div>

    {/* ሁለተኛው ቪዲዮ (ከ assets ፎልደር - አሁን የጨመርነው) */}
    <div style={{ marginBottom: '30px', textAlign: 'center' }}>
      <h3><u>Project 2 (Internal Assets Video)</u></h3>
      <video width="100%" height="auto" controls muted loop className="custom-video">
        {/* እዚህ ጋር import ያደረግነውን ተለዋዋጭ (secondVideo) እንጠቀማለን */}
        <source src={secondVideo} type="video/mp4" />
       "Your browser does not support the video tag."
      </video>
    </div>
  </div>
);

export default Projects;