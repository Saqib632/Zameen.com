'use client';
import React, { useState } from 'react';
import { FaHome, FaBuilding, FaStore } from "react-icons/fa";

const PropertySection = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '20px'
    }}>
      <h2 style={{
        fontSize: '24px',
        fontWeight: '600',
        color: '#333',
        marginBottom: '10px',
        marginTop:'90px'
      }}>Browse Properties</h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
        gap: '20px',
        width: '100%'
      }}>
        <PropertySlider />
        <PlotSlider />
        <CommercialSlider />
      </div>
    </div>
  );
};

// Common styles that can be shared across all sliders
const commonStyles = {
  container: {
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
    backgroundColor: '#fff',
    height: '100%',
    minHeight: '300px',
    display: 'flex',
    flexDirection: 'column' as const,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px',
    gap: '15px',
  },
  iconContainer: {
    borderRadius: '50%',
    padding: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    margin: 0,
  },
  sliderContainer: {
    display: 'flex',
    overflowX: 'auto',
    gap: '15px',
    padding: '10px 0',
    scrollbarWidth: 'none' as const,
    msOverflowStyle: 'none' as const,
    '&::-webkit-scrollbar': {
      display: 'none',
    },
    flex: 1,
  },
  propertyCard: {
    minWidth: '120px',
    height:'74px',
    padding: '10px',
    borderRadius: '8px',
    textAlign: 'center' as const,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-3px)',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    },
  },
  title: {
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '5px',
    color: '#222',
  },
  subtitle: {
    fontSize: '12px',
    color: '#666',
  },
  sliderTabs: {
    display: 'flex',
    gap: '10px',
    marginBottom: '15px',
  },
  sliderTab: {
    padding: '8px 16px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    fontSize: '14px',
    border: '1px solid #e0e0e0',
  },
};

const PropertySlider = () => {
  const [activeSlider, setActiveSlider] = useState(0);

  const sliderData = [
    [
      { title: "5 Marla", subtitle: "Houses" },
      { title: "10 Marla", subtitle: "Houses" },
      { title: "3 Marla", subtitle: "Houses" },
      { title: "New", subtitle: "Houses" },
      { title: "Low Price", subtitle: "All Homes" },
    ],
    [
      { title: "On Instalments", subtitle: "Houses" },
      { title: "1 Bedroom", subtitle: "Flats" },
      { title: "2 Bedroom", subtitle: "Flats" },
      { title: "3 Bedroom", subtitle: "Flats" },
      { title: "On Instalments", subtitle: "Flats" },
    ],
  ];

  const styles = {
    ...commonStyles,
    container: {
      ...commonStyles.container,
    },
    iconContainer: {
      ...commonStyles.iconContainer,
      backgroundColor: '#f0f7ff',
    },
    propertyCard: {
      ...commonStyles.propertyCard,
      backgroundColor: '#f9f9f9',
      border: '1px solid #eaeaea',
      '&:hover': {
        ...commonStyles.propertyCard['&:hover'],
        backgroundColor: '#fff',
      },
    },
    sliderTab: {
      ...commonStyles.sliderTab,
      color: '#666',
    },
    activeTab: {
      backgroundColor: '#e6f2ff',
      color: '#0066cc',
      fontWeight: '600',
      border: '1px solid #cce0ff',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.iconContainer}>
          <FaHome style={{ color: '#0066cc', fontSize: '20px' }} />
        </div>
        <h2 style={styles.heading}>Residential</h2>
      </div>
      
      <div style={styles.sliderTabs}>
        <div 
          style={{ 
            ...styles.sliderTab, 
            ...(activeSlider === 0 ? styles.activeTab : {}) 
          }}
          onClick={() => setActiveSlider(0)}
        >
          Houses
        </div>
        <div 
          style={{ 
            ...styles.sliderTab, 
            ...(activeSlider === 1 ? styles.activeTab : {}) 
          }}
          onClick={() => setActiveSlider(1)}
        >
          Flats
        </div>
      </div>
      
      <div style={styles.sliderContainer}>
        {sliderData[activeSlider].map((item, index) => (
          <div key={index} style={styles.propertyCard}>
            <h3 style={styles.title}>{item.title}</h3>
            <p style={styles.subtitle}>{item.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const PlotSlider = () => {
  const [activeSlider, setActiveSlider] = useState(0);

  const sliderData = [
    [
      { title: "Residential", subtitle: "Plots" },
      { title: "Commercial", subtitle: "Plots" },
      { title: "Plot Form", subtitle: "" },
      { title: "Agricultural", subtitle: "Land" },
      { title: "Industrial", subtitle: "Land" },
    ],
    [
      { title: "Developed", subtitle: "Residential Plots" },
      { title: "Corner", subtitle: "Residential Plots" },
      { title: "Low Price", subtitle: "Residential Plots" },
      { title: "Park Facing", subtitle: "Residential Plots" },
    ],
  ];

  const styles = {
    ...commonStyles,
    container: {
      ...commonStyles.container,
    },
    iconContainer: {
      ...commonStyles.iconContainer,
      backgroundColor: '#fff5e6',
    },
    propertyCard: {
      ...commonStyles.propertyCard,
      backgroundColor: '#fff9f0',
      border: '1px solid #f0e6cc',
      '&:hover': {
        ...commonStyles.propertyCard['&:hover'],
        backgroundColor: '#fff',
      },
    },
    sliderTab: {
      ...commonStyles.sliderTab,
      color: '#666',
    },
    activeTab: {
      backgroundColor: '#fff0cc',
      color: '#cc8800',
      fontWeight: '600',
      border: '1px solid #ffdd99',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.iconContainer}>
          <FaBuilding style={{ color: '#cc8800', fontSize: '20px' }} />
        </div>
        <h2 style={styles.heading}>Plots & Land</h2>
      </div>
      
      <div style={styles.sliderTabs}>
        <div 
          style={{ 
            ...styles.sliderTab, 
            ...(activeSlider === 0 ? styles.activeTab : {}) 
          }}
          onClick={() => setActiveSlider(0)}
        >
          Plot Types
        </div>
        <div 
          style={{ 
            ...styles.sliderTab, 
            ...(activeSlider === 1 ? styles.activeTab : {}) 
          }}
          onClick={() => setActiveSlider(1)}
        >
          Popular
        </div>
      </div>
      
      <div style={styles.sliderContainer}>
        {sliderData[activeSlider].map((item, index) => (
          <div key={index} style={styles.propertyCard}>
            <h3 style={styles.title}>{item.title}</h3>
            <p style={styles.subtitle}>{item.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const CommercialSlider = () => {
  const [activeSlider, setActiveSlider] = useState(0);

  const sliderData = [
    [
      { title: "Small", subtitle: "Offices" },
      { title: "New", subtitle: "Offices" },
    ],
    [
      { title: "On Instalments", subtitle: "Shops" },
      { title: "Small", subtitle: "Shops" },
      { title: "New", subtitle: "Shops" },
      { title: "Running", subtitle: "Shops" },
    ],
  ];

  const styles = {
    ...commonStyles,
    container: {
      ...commonStyles.container,
    },
    iconContainer: {
      ...commonStyles.iconContainer,
      backgroundColor: '#f0f6ff',
    },
    propertyCard: {
      ...commonStyles.propertyCard,
      backgroundColor: '#f0f6ff',
      border: '1px solid #d6e4ff',
      '&:hover': {
        ...commonStyles.propertyCard['&:hover'],
        backgroundColor: '#fff',
      },
    },
    sliderTab: {
      ...commonStyles.sliderTab,
      color: '#666',
    },
    activeTab: {
      backgroundColor: '#e6f0ff',
      color: '#3366cc',
      fontWeight: '600',
      border: '1px solid #c2d6ff',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.iconContainer}>
          <FaStore style={{ color: '#3366cc', fontSize: '20px' }} />
        </div>
        <h2 style={styles.heading}>Commercial</h2>
      </div>
      
      <div style={styles.sliderTabs}>
        <div 
          style={{ 
            ...styles.sliderTab, 
            ...(activeSlider === 0 ? styles.activeTab : {}) 
          }}
          onClick={() => setActiveSlider(0)}
        >
          Offices
        </div>
        <div 
          style={{ 
            ...styles.sliderTab, 
            ...(activeSlider === 1 ? styles.activeTab : {}) 
          }}
          onClick={() => setActiveSlider(1)}
        >
          Shops
        </div>
      </div>
      
      <div style={styles.sliderContainer}>
        {sliderData[activeSlider].map((item, index) => (
          <div key={index} style={styles.propertyCard}>
            <h3 style={styles.title}>{item.title}</h3>
            <p style={styles.subtitle}>{item.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropertySection;