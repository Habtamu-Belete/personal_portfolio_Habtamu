import React from 'react';
import { personalInfo } from '../utils/projectData';

const About = () => {
  // 1. ክህሎቶችን ከነሊንካቸው በ Object መልክ እናዘጋጃለን
  const skills = [
    { name: "React", url: "https://react.dev" },
    { name: "JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "HTML/CSS", url: "https://www.w3schools.com/html/" },
    { name: "Node.js", url: "https://nodejs.org" },
    { name: "MongoDB", url: "https://www.mongodb.com" },
    { name: "Express", url: "https://expressjs.com" },
    { name: "Git", url: "https://git-scm.com" },
    { name: "RESTful APIs", url: "https://restfulapi.net" }
  ];
            
  return (
    <div className="page about-container">
      <section className="about-hero">
        <h1> About Me:-</h1>
        <p className="about-text">
          "Hello! I am Habtamu Belete, an Information Technology student at the University 
          of Gondar. My academic journey in the Department of IT has fueled my deep interest in
           web design and software development. I love building digital experiences that are both
            functional and visually appealing. With a solid foundation in programming languages 
            and web technologies, I am eager to contribute to innovative projects and collaborate 
            with like-minded professionals. Let's connect and create something amazing together!"
        </p>
      </section>

      <section className="university-section">
        <h3><u>Education:-</u></h3>
        <div className="edu-card">
          <h4>Gondar University (UoG):-</h4>
          <p>Bachelor of Science in Information Technology</p>
          <small>2026:- Present</small>
        </div>
      </section>

      <section className="skills-section">
        <h3><u>Technologies I Use (Click the link):-</u></h3>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            /* 2. እዚህ ጋር <a> ታግ በመጠቀም ወደ ሊንክ ቀይረነዋል */
            <a 
              href={skill.url} 
              key={index} 
              target="_blank" 
              rel="noreferrer" 
              className="skill-badge link-badge"
            >
              {skill.name}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;