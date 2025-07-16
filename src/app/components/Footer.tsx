import React from 'react'
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaFacebookF, FaInstagram, FaYoutube, FaXTwitter, FaLinkedinIn } from "react-icons/fa6";

const styles = {
  footer: {
    backgroundColor: '#1f1f1f',
    paddingTop: '3%',
    color: '#BDBDBD',
    paddingLeft: '10%',
    paddingRight: '10%',
    paddingBottom: '5%',
    display: 'flex',
    flexDirection: 'row' as const,
    gap: '10%',
    flexWrap: 'wrap' as const,
    '@media (max-width: 768px)': {
      flexDirection: 'column' as const,
      gap: '30px',
      paddingLeft: '5%',
      paddingRight: '5%',
    }
  },
  Company: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '20px',
    minWidth: '150px',
    '@media (max-width: 768px)': {
      width: '100%',
    }
  },
  heading: {
    fontSize: '17px',
    fontWeight: 600
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    rowGap: '12px',
    marginLeft: '2%'
  },
  socialSection: {
    marginBottom: '32px',
    '@media (max-width: 768px)': {
      width: '100%',
      marginTop: '20px'
    }
  },
  socialIcons: {
    display: 'flex',
    gap: '18px',
    '@media (max-width: 480px)': {
      justifyContent: 'space-between',
      gap: '12px'
    }
  },
  roshanAccount: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px'
  },
  addressContainer: {
    marginTop: '12px', 
    color: '#BDBDBD',
    '@media (max-width: 768px)': {
      marginTop: '20px'
    }
  },
  contactItem: {
    display: 'flex', 
    alignItems: 'flex-start', 
    gap: '8px', 
    marginBottom: '8px'
  }
}

const Footer = () => {
  return (
    <div style={styles.footer}>
      <div style={styles.Company}>
        <div style={styles.heading}>
          Company
        </div>
        <div>
          <ul style={styles.list}>
            <li>About Us</li>
            <li>Contact Us</li>
            <li>Jobs</li>
            <li>Help & Support</li>
            <li>Advertise On Zameen</li>
            <li>Terms Of Use</li>
          </ul>
        </div>
      </div>
      
      <div style={styles.Company}>
        <div style={styles.heading}>
          Connect
        </div>
        <div>
          <ul style={styles.list}>
            <li>Blog</li>
            <li>News</li>
            <li>Forum</li>
            <li>Expo</li>
            <li>Real Estate Agents</li>
            <li>Add Property</li>
          </ul>
        </div>
      </div>
      
      <div style={styles.Company}>
        <div style={styles.heading}>
          Head Office
        </div>
        <div style={styles.addressContainer}>
          <div style={styles.contactItem}>
            <span style={{ marginTop: '2%' }}><FaLocationDot /></span>
            <span>
              Pearl One, 94-B/I, MM Alam Road,<br />
              Gulberg III, Lahore, Pakistan
            </span>
          </div>
          <div style={styles.contactItem}>
            <span style={{ marginTop: '2%' }}><FaPhoneAlt /></span>
            <span>
              0800-ZAMEEN (92633)<br />
              Monday To Sunday 9AM To 6PM
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span><MdEmail /></span>
            <span>Email Us</span>
          </div>
        </div>
      </div>
      
      <div style={styles.socialSection}>
        <div style={{ fontWeight: 600, color: '#BDBDBD', marginBottom: '12px' }}>
          Roshan Digital Account
        </div>
        <div style={styles.roshanAccount}>
          <img src="/path-to-your-roshan-logo.png" alt="" style={{ height: '48px' }} />
          <div style={{ color: '#BDBDBD', fontSize: '10px' }}>
            ROSHAN<br />DIGITAL<br />ACCOUNT
          </div>
        </div>
        
        <div style={{ fontWeight: 600, color: '#BDBDBD', marginBottom: '16px', marginTop: '24px' }}>
          Get Connected
        </div>
        
        <div style={styles.socialIcons}>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: '#4267B2', fontSize: '2.2rem' }}>
            <FaFacebookF />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: '#E1306C', fontSize: '2.2rem' }}>
            <FaInstagram />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" style={{ color: '#FF0000', fontSize: '2.2rem' }}>
            <FaYoutube />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: '#fff', background: '#000', borderRadius: '50%', fontSize: '2.2rem', padding: '2px' }}>
            <FaXTwitter />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: '#0077B5', fontSize: '2.2rem' }}>
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </div>
    
  )
}

export default Footer