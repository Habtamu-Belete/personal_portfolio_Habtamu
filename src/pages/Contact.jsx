import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs.send(
      'service_18p8s05',   
      'template_wwoe2gf',  
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      'tWRP_w5LehPI5bbhN'    
    )
    .then((result) => {
        alert(`Thank you ${formData.name}! Your message has been sent successfully.`);
        setFormData({ name: '', email: '', message: '' });
    }, (error) => {
        alert("Oops! Something went wrong. Please try again later.");
    });
  };

  return (
    <div className="page contact-container">
      <h2><u>Contact Me:-</u></h2>
      
      <div className="contact-content">
        {/* የሶሻል ሚዲያ እና አድራሻ ክፍል */}
        <div className="contact-info">
          <h3><u>Address:-</u></h3>
          {/* እዚህ ጋር ኢሞጂዎቹ ወደ Font Awesome ተቀይረዋል */}
          <p><i className="fas fa-map-marker-alt"></i> Gondar, Ethiopia</p>
          <p><i className="fas fa-envelope"></i> habbtamubelete@gmail.com</p>
          <p><i className="fas fa-phone-alt"></i> +251 932 66 89 82</p>
          
          <div className="social-links">
            <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
              <i className="fab fa-github"></i> GitHub
            </a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin"></i> LinkedIn
            </a>
            <a href="https://t.me/yourusername" target="_blank" rel="noreferrer">
              <i className="fab fa-telegram"></i> Telegram
            </a>
          </div>
        </div>

        {/* የመልዕክት መላኪያ ፎርም */}
        <form ref={form} className="contact-form" onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="name" 
            placeholder="Name" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required 
          />
          <input 
            type="email" 
            name="email" 
            placeholder="email" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required 
          />
          <textarea 
            name="message" 
            placeholder="message..." 
            rows="5"
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            required
          ></textarea>
          <button type="submit" className="btn">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;