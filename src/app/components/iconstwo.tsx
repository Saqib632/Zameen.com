import React from 'react';
import { MdOutlineSearch, MdOutlineTrendingUp, MdOutlineSwapVert, MdOutlineAssessment } from "react-icons/md";

const styles = {
  outer: {
    maxWidth: '1390px',
    margin: '0 auto',
    padding: '20px'
  },
  heading: {
    marginTop: '35px',
    marginBottom: '30px',
    fontSize: '24px',
    fontWeight: 600
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    width: '100%'
  },
  card: {
    display: 'flex',
   
    gap: '15px',
    padding: '20px',
   
    backgroundColor: '#fff',
   
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
    }
  },
  iconContainer: {
    height: '90px',
    width: '140px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '15px'
  },
  textContainer: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1px'
  },
  title: {
    fontSize: '20px',
    fontWeight: 600,
    marginBottom: '5px'
  },
  subtitle: {
    fontSize: '14px',
    color: '#666',
    lineHeight: '1.4'
  }
};

const ExploreSection = () => {
  const features = [
    {
      icon: <MdOutlineSearch style={{ fontSize: '40px', color: '#4CAF50' }} />,
      bgColor: '#E8F5E9',
      title: 'Plot Finder',
      subtitle: 'Find plots in any housing society'
    },
    {
      icon: <MdOutlineAssessment style={{ fontSize: '40px', color: '#2196F3' }} />,
      bgColor: '#E3F2FD',
      title: 'Property Index',
      subtitle: 'Track changes in real estate prices'
    },
    {
      icon: <MdOutlineSwapVert style={{ fontSize: '40px', color: '#9C27B0' }} />,
      bgColor: '#F3E5F5',
      title: 'Area Unit Converter',
      subtitle: 'Convert any area unit instantly'
    },
    {
      icon: <MdOutlineTrendingUp style={{ fontSize: '40px', color: '#FF9800' }} />,
      bgColor: '#FFF3E0',
      title: 'Property Trends',
      subtitle: 'Find popular areas to buy property'
    }
  ];
  return (
    <div style={styles.outer}>
      <div style={styles.gridContainer}>
        {features.map((feature, index) => (
          <div key={index} style={styles.card}>
            <div style={{ ...styles.iconContainer, backgroundColor: feature.bgColor }}>
              {feature.icon}
            </div>
            <div style={styles.textContainer}>
              <div style={styles.title}>{feature.title}</div>
              <div style={styles.subtitle}>{feature.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExploreSection;
