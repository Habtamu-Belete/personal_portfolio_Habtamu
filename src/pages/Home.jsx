import React from 'react';
import { personalInfo } from '../utils/projectData';
import gondar from '../assets/gondar.jpg';
const Home = () => (
  <div className="home-container">
    <div className="hero-section">
      <img src={gondar} alt={personalInfo.name} className="gondar-img" />
      <h1>My Name Is {personalInfo.name} </h1>
      <h3>{personalInfo.education}</h3>
       <img src="/personal_portfolio_Habtamu/q.jpg" alt="Profile" style={{ width: '400px', borderRadius: '100px' }} />
      
      <p>{personalInfo.bio}</p>
      <a href={personalInfo.cvLink} download className="btn">Download My CV</a>
    </div>
  </div>
);

export default Home;