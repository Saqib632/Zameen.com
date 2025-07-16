'use client';
import React, { useState, useEffect, useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { IoLocation } from "react-icons/io5";
const AgencySlider = () => {
  // Agency data sets
  const agencyGroups = [
    [
      { name: "MAC Estate & Builders", location: "Islamabad" },
      { name: "AI-Noor Estate & Build...", location: "Islamabad" },
      { name: "Sarmaya Properties", location: "Islamabad" },
      { name: "Ahmed Real Estate & B...", location: "Islamabad" },
      { name: "Zaman Associates & Bu...", location: "Islamabad" },
      { name: "Man Brothers Real Est...", location: "Islamabad" },
      { name: "Pak Land Estate", location: "Islamabad" },
      { name: "Madni Associates", location: "Islamabad" }
    ],
    [
      { name: "Estate & Estate", location: "Islamabad" },
      { name: "SA Real Estate", location: "Islamabad" },
      { name: "Wirasat Real Estate", location: "Islamabad" },
      { name: "ARK Marketing", location: "Islamabad" },
      { name: "Signature Resort Murree", location: "Islamabad" },
      { name: "Chohan Hay Estate", location: "Islamabad" },
      { name: "Al Bakir Marketing", location: "Islamabad" },
      { name: "Allied Properties", location: "Islamabad" }
    ]
  ];

  const [activeGroup, setActiveGroup] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [slideWidth, setSlideWidth] = useState(220);

  // Auto slide effect
  useEffect(() => {
    const startAutoSlide = () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setCurrentSlide(prev => {
          const agencies = agencyGroups[activeGroup];
          const maxSlides = agencies.length - Math.floor(getVisibleSlides());
          return prev >= maxSlides ? 0 : prev + 1;
        });
      }, 3000); // Change slide every 3 seconds
    };

    startAutoSlide();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [activeGroup]);

  // Handle slide change
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({
        left: currentSlide * slideWidth,
        behavior: 'smooth'
      });
    }
  }, [currentSlide]);

  useEffect(() => {
    const updateSlideWidth = () => {
      if (sliderRef.current) {
        const card = sliderRef.current.querySelector('.agency-card');
        if (card && card instanceof HTMLElement) setSlideWidth(card.offsetWidth + 20); // 20 is the gap
      }
    };
    updateSlideWidth();
    window.addEventListener('resize', updateSlideWidth);
    return () => window.removeEventListener('resize', updateSlideWidth);
  }, []);

  const getVisibleSlides = () => {
    if (typeof window === 'undefined') return 4;
    const width = window.innerWidth;
    if (width < 640) return 1;
    if (width < 768) return 2;
    if (width < 1024) return 3;
    return 4;
  };

  const nextSlide = () => {
    const agencies = agencyGroups[activeGroup];
    const maxSlides = agencies.length - Math.floor(getVisibleSlides());
    setCurrentSlide(prev => (prev >= maxSlides ? 0 : prev + 1));
    resetAutoSlide();
  };

  const prevSlide = () => {
    const agencies = agencyGroups[activeGroup];
    const maxSlides = agencies.length - Math.floor(getVisibleSlides());
    setCurrentSlide(prev => (prev <= 0 ? maxSlides : prev - 1));
    resetAutoSlide();
  };

  const resetAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentSlide(prev => {
        const agencies = agencyGroups[activeGroup];
        const maxSlides = agencies.length - Math.floor(getVisibleSlides());
        return prev >= maxSlides ? 0 : prev + 1;
      });
    }, 3000);
  };

  const switchGroup = (index: number) => {
    setActiveGroup(index);
    setCurrentSlide(0);
    resetAutoSlide();
  };

  return (
    <div className="agency-slider-container">
      <div className="slider-header">
        <h2 className="slider-title">Titanium Agencies</h2>
        {/* Removed group-tabs and buttons for Group 1 and Group 2 */}
      </div>
      
      <div className="slider-wrapper">
        <button className="slider-button prev" onClick={prevSlide}>
          <FaChevronLeft />
        </button>
        
        <div className="agencies-scroller" ref={sliderRef}>
          {agencyGroups[activeGroup].map((agency, index) => (
            <div key={index} className="agency-card">
                <div className='image'>
                    <img src={index >= 0 && index < 8 ? `/image${10 + index}.jpg` : '/image10.jpg'} alt={agency.name} />
                </div>
                <div className='text'>
              <h3 className="agency-name">{agency.name}</h3>
              <p className="agency-location"><IoLocation /> {agency.location}</p>
              </div>
            </div>
          ))}
        </div>
        
        <button className="slider-button next" onClick={nextSlide}>
          <FaChevronRight />
        </button>
      </div>

      <style jsx>{`
        .agency-slider-container {
          max-width: 1390px;
          margin: 40px auto;
          padding: 0 20px;
          position: relative;
        }
        .image{
            height:43px;
            width:43px;
            border-radius:5%;
        }
        .slider-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 15px;
        }
        
        .slider-title {
          font-size: 24px;
          color: #333;
          margin: 0;
        }
        
        .group-tabs {
          display: flex;
          gap: 10px;
        }
        
        .group-tab {
          padding: 8px 16px;
          background: #f0f0f0;
          border: none;
          border-radius: 20px;
          cursor: pointer;
          font-size: 14px;
          transition: all 0.3s ease;
        }
        
        .group-tab.active {
          background: #34a138;
          color: white;
        }
        
        .slider-wrapper {
          display: flex;
          align-items: center;
          gap: 10px;
          position: relative;
        }
        
        .slider-button {
          background: #34a138;
          color: white;
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          flex-shrink: 0;
          z-index: 2;
        }
        
        .slider-button:hover {
          background: #2a812d;
        }
        
        .slider-button.prev {
          margin-right: -20px;
        }
        
        .slider-button.next {
          margin-left: -20px;
        }
        
        .agencies-scroller {
          display: flex;
          overflow-x: auto;
          scroll-behavior: smooth;
          gap: 20px;
          padding: 20px 10px;
          scrollbar-width: none;
          -ms-overflow-style: none;
          flex-grow: 1;
          scroll-snap-type: x mandatory;
        }
        
        .agencies-scroller::-webkit-scrollbar {
          display: none;
        }
        
        .agency-card {
          background: white;
          border-radius: 8px;
          padding: 20px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          transition: transform 0.3s ease;
          min-width: 200px;
          flex: 0 0 auto;
          display:flex;
          scroll-snap-align: start;
          gap:20px
        }
        
        .agency-card:hover {
          transform: translateY(-5px);
        }
        
        .agency-name {
          font-size: 16px;
          color: #222;
          margin-bottom: 5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        
        .agency-location {
          font-size: 14px;
          color: #666;
          display: flex;
          align-items: center;
          
          text-align: center;
          gap: 6px;
        }
        
        @media (max-width: 768px) {
          .slider-button {
            width: 35px;
            height: 35px;
          }
          
          .agency-card {
            min-width: 180px;
            padding: 15px;
          }
        }
        
        @media (max-width: 576px) {
          .slider-title {
            font-size: 20px;
          }
          
          .agency-card {
            min-width: 160px;
          }
          
          .group-tabs {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default AgencySlider;