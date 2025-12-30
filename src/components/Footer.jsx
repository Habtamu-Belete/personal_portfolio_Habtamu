import React from 'react';
// የሚያስፈልጉ አይከኖችን ማስገባት (Importing icons)
import { FaFacebook, FaTiktok, FaInstagram, FaEnvelope, FaGoogle, FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" style={styles.footer}>
      <div className="footer-content" style={styles.content}>
        
        {/* የባለቤትነት መግለጫ */}
        <p>© {2026} Habtamu Belete. All rights reserved.</p>
        
        {/* የትምህርት ክፍል መረጃ */}
        <div className="footer-info">
          <span>University of Gondar, IT Student</span>
        </div>

        {/* የሶሻል ሚዲያ አይከኖች */}
        <div className="social-icons" style={styles.iconContainer}>
          <a href="mailto:your-email@gmail.com" target="_blank" rel="noreferrer"><FaEnvelope style={styles.icon} title="Email" /></a>
          <a href="https://facebook.com/yourprofile" target="_blank" rel="noreferrer"><FaFacebook style={styles.icon} title="Facebook" /></a>
          <a href="https://tiktok.com/@yourhandle" target="_blank" rel="noreferrer"><FaTiktok style={styles.icon} title="TikTok" /></a>
          <a href="https://instagram.com/yourprofile" target="_blank" rel="noreferrer"><FaInstagram style={styles.icon} title="Instagram" /></a>
          <a href="https://google.com" target="_blank" rel="noreferrer"><FaGoogle style={styles.icon} title="Google" /></a>
          <a href="#"><FaXTwitter style={styles.icon} /></a> {/* አዲሱ የ X ሎጎ */}
        </div>

      </div>
    </footer>
  );
};

// ለአሁኑ በኮዱ ውስጥ የቀለለ ስታይል (Inline Styles)
const styles = {
  footer: {
    backgroundColor: '#333',
    color: 'white',
    padding: '20px 0',
    textAlign: 'center',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  iconContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginTop: '10px',
  },
  icon: {
    fontSize: '24px',
    color: 'white',
    cursor: 'pointer',
  }
};

export default Footer;