import React, { useState } from 'react'; // useState ጨምረናል
import { projects } from '../utils/projectData';
import ProjectCard from '../components/ProjectCard';

// 1. በ assets ውስጥ ያለውን ቪዲዮ import አድርግ
import secondVideo from '../assets/video2.mp4'; 

const Projects = () => {
  // ፖፕአፑን ለመቆጣጠር የሚያገለግል State
  const [selectedImg, setSelectedImg] = useState(null);

  const openPopup = (imgUrl) => {
    setSelectedImg(imgUrl);
  };

  const closePopup = () => {
    setSelectedImg(null);
  };

  return (
    <div className="page">
      <h2><u>Major Projects I Have Developed:-</u></h2>
      
      <div className="project-grid">
        {/* ምስሉ ሲነካ እንዲከፈት onClick ጨምረንለታል */}
        <img 
          src="/q.jpg" 
          alt="Habtamu" 
          style={{ width: '200px', borderRadius: '10px', cursor: 'pointer' }} 
          onClick={() => openPopup("/q.jpg")}
        />

        {projects.map(proj => (
          <ProjectCard key={proj.id} project={proj} />
        ))}
      </div>

      {/* ቪዲዮዎች */}
      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h3><u>Project 1 (Public Assets Video)</u></h3>
        <video width="100%" height="auto" controls muted loop className="custom-video">
          <source src="/video3.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <div style={{ marginBottom: '30px', textAlign: 'center' }}>
        <h3><u>Project 2 (Internal Assets Video)</u></h3>
        <video width="100%" height="auto" controls muted loop className="custom-video">
          <source src={secondVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* --- POPUP MODAL ክፍል --- */}
      {selectedImg && (
        <div className="image-popup-overlay" onClick={closePopup}>
          <div className="popup-content">
            <span className="close-btn">&times;</span>
            <img src={selectedImg} alt="Popup" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;