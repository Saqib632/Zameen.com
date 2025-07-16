import React from 'react';
import { MdOutlineConstruction, MdOutlineHome, MdOutlineCalculate, MdOutlineMap } from "react-icons/md";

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
    justifyContent: 'center'
  },
  textContainer: {
    display: 'flex',
    gap:'1px',
    flexDirection: 'column' as const,
    justifyContent: 'center'
  },
  title: {
    fontSize: '18px',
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
      icon: <MdOutlineConstruction style={{ fontSize: '40px', color: '#ff9800' }} />,
      bgColor: '#fcf8ed',
      title: 'New Projects',
      subtitle: 'The best investment opportunities',
      
    },
    {
      icon: <MdOutlineCalculate style={{ fontSize: '40px', color: '#4caf50' }} />,
      bgColor: '#e8f5e9',
      title: 'Construction Cost Calculator',
      subtitle: 'Get Construction cost eficient',
     
    },
    {
      icon: <MdOutlineHome style={{ fontSize: '40px', color: '#2196f3' }} />,
      bgColor: '#e3f2fd',
      title: 'Home Loan Calculator',
      subtitle: 'Find affordable loan packages'
    },
    {
      icon: <MdOutlineMap style={{ fontSize: '40px', color: '#9c27b0' }} />,
      bgColor: '#f3e5f5',
      title: 'Area Guides',
      subtitle: 'Explore housing society in pakistan'
    }
  ];

  return (
    <div style={styles.outer}>
      <div style={styles.heading}>
        Explore more on Zameen
      </div>
      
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