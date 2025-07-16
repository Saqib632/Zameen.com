'use client';
import React, { useState } from 'react';
import { FaHome, FaPlus, FaBars } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";
import { IoPersonOutline } from "react-icons/io5";

const Nave = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleDropdown = () => setShowDropdown(!showDropdown);
  const toggleMobileMenu = () => setShowMobileMenu(!showMobileMenu);

  return (
    <>
      <div className="nav-container">
        <div className="nav-bar">
          <div className="home">
            <FaHome />
            <div className="heading">PROPERTIES</div>
          </div>

          <button className="mobile-menu-button" onClick={toggleMobileMenu}>
            <FaBars />
          </button>

          <div className={`nav-items ${showMobileMenu ? 'show' : ''}`}>
            <ul className="main-links">
              <li>PLOT FINDER</li>
              <li>AREA GUIDES</li>
              <li>BLOG</li>
              <li>BLOGS</li>
              <li>MAPS</li>
            </ul>

            <select className="nav-select">
              <option value="">TOOLS</option>
              <option value="home-loan">Home Loan Calculator</option>
              <option value="unit-converter">Area Unit Converter</option>
              <option value="land-records">Land Record Pages</option>
              <option value="construction">Construction Cost Calculator</option>
            </select>

            <select className="nav-select">
              <option value="">MORE</option>
              <option value="forum">Forum</option>
              <option value="index">Index</option>
              <option value="trends">Trends</option>
            </select>

            <div className="property-id">
              <input type="text" placeholder='Property ID' />
            </div>

            <button className="add-property">
              <FaPlus />
              Add Property 
            </button>

            <div className="urdu-flag">
              <img src="image.png" alt="Urdu" />
            </div>

            <div className="dropdown-container">
              <div className="dropdown-trigger" onClick={toggleDropdown}>
                <IoIosSettings />
              </div>

              {showDropdown && (
                <div className="dropdown-menu">
                  <div className="dropdown-item">Change Area Unit</div>
                  <div className="dropdown-item">Change Currency</div>
                </div>
              )}
            </div>

            <div className="person-icon">
              <IoPersonOutline size={25} />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .nav-container {
          width: 100%;
        }

        .nav-bar {
          background-color: #34a138;
          height: 50px;
          display: flex;
          align-items: center;
          position: relative;
          padding: 0 15px;
        }

        .home {
          display: flex;
          align-items: center;
          color: white;
          font-size: 25px;
          gap: 10px;
          margin-left: 19px;
        }

        .heading {
          font-size: 13px;
          font-weight: bold;
        }

        .mobile-menu-button {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 20px;
          cursor: pointer;
          margin-left: auto;
        }

        .nav-items {
          display: flex;
          align-items: center;
          flex-grow: 1;
        }

        .main-links {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 15px;
          color: white;
          font-size: 13px;
          font-weight: 600;
        }

        .nav-select {
          width: 65px;
          margin-left: 10px;
          font-size: 13px;
          font-weight: 600;
          color: white;
          background-color: transparent;
          border: none;
          outline: none;
        }

        .nav-select option {
          color: black;
        }

        .property-id {
          border: 1px solid #fff;
          border-radius: 5px;
          width: 120px;
          padding-left: 10px;
          margin-left: 400px;
          background-color: transparent;
        }

        .property-id input {
          color: white;
          border: none;
          outline: none;
          background-color: transparent;
          width: 100%;
          height: 30px;
        }

        .add-property {
          color: black;
          font-weight: 600;
          margin-left: 15px;
          background-color: #ffffff;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-radius: 8px;
          padding: 5px 12px;
          font-size: 10px;
          gap: 8px;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.07);
          border: none;
          white-space: nowrap;
        }

        .urdu-flag {
          margin-left: 15px;
        }

        .urdu-flag img {
          height: 25px;
          width: 25px;
          object-fit: cover;
        }

        .dropdown-container {
          position: relative;
          display: inline-block;
          margin-left: 15px;
        }

        .dropdown-trigger {
          display: flex;
          align-items: center;
          cursor: pointer;
          color: white;
          font-size: 25px;
        }

        .dropdown-menu {
          position: absolute;
          right: 0;
          background-color: white;
          border-radius: 4px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
          min-width: 160px;
          z-index: 1001;
          margin-top: 5px;
          max-height: 120px;
          overflow-y: auto;
        }

        .dropdown-item {
          padding: 8px 16px;
          color: #333;
          font-size: 13px;
          cursor: pointer;
        }

        .dropdown-item:hover {
          background-color: #f5f5f5;
        }

        .person-icon {
          margin-left: 15px;
          color: white;
        }

        /* Responsive Styles */
        @media (max-width: 1200px) {
          .main-links {
            gap: 10px;
          }
          .property-id {
            width: 100px;
          }
        }

        @media (max-width: 992px) {
          .main-links li {
            display: none;
          }
          .main-links li:first-child {
            display: block;
          }
        }

        @media (max-width: 768px) {
          .mobile-menu-button {
            display: block;
          }

          .nav-items {
            position: fixed;
            top: 50px;
            left: 0;
            width: 100%;
            height: calc(100vh - 50px);
            background-color: #34a138;
            flex-direction: column;
            align-items: flex-start;
            padding: 15px;
            gap: 15px;
            display: none;
            z-index: 1000;
            overflow-y: auto;
          }

          .nav-items.show {
            display: flex;
          }

          .main-links {
            flex-direction: column;
            width: 100%;
            gap: 10px;
          }

          .main-links li {
            display: block;
            padding: 8px 0;
          }

          .nav-select, .property-id, .add-property, .urdu-flag, .dropdown-container, .person-icon {
            margin-left: 0;
            width: 100%;
          }

          .property-id input {
            width: 100%;
          }

          .dropdown-menu {
            right: auto;
            left: 0;
            max-height: 150px;
            overflow-y: auto;
          }
        }

        @media (max-width: 576px) {
          .home {
            font-size: 20px;
          }

          .heading {
            font-size: 12px;
          }

          .add-property {
            padding: 5px 8px;
          }
        }
      `}</style>
    </>
  );
};

export default Nave;
