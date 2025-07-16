import React from 'react';
import { MdKeyboardArrowRight } from "react-icons/md";

const Navtwo = () => {
  return (
    <>
      <style>{`
        .navtwo-container {
          background-color: #f7f7f8;
          display: flex;
          align-items: center;
          padding: 10px 20px;
          gap: 20px;
          overflow-x: auto; /* Allows horizontal scrolling on small screens */
          white-space: nowrap; /* Prevents items from wrapping */
        }

        .navtwo-logo img {
          height: 40px;
          width: auto;
          flex-shrink: 0; /* Prevents logo from shrinking */
        }

        .navtwo-links ul {
          display: flex;
          list-style: none;
          padding: 0;
          margin: 0;
          gap: 20px;
          color: gray;
          font-size: 1rem;
        }

        .navtwo-links li {
          display: flex;
          align-items: center;
          border-right: 1px solid gray;
          padding-right: 20px;
        }

        .navtwo-links .no-border {
          border-right: none;
        }

        .icon {
          margin-left: 5px;
          margin-top: 2px;
          font-size: 1.2em;
        }

        /* Remove horizontal scroll on larger screens */
        @media (min-width: 769px) {
          .navtwo-container {
            overflow-x: visible;
            flex-wrap: wrap;
          }
        }

        /* Adjust spacing for very small screens */
        @media (max-width: 480px) {
          .navtwo-links ul {
            gap: 15px;
          }
          
          .navtwo-links li {
            padding-right: 15px;
          }
        }
      `}</style>

      <div className="navtwo-container">
        <div className="navtwo-logo">
          <img src="image3.jpg" alt="Company Logo" />
        </div>
        <div className="navtwo-links">
          <ul>
            <li>
              BUY <MdKeyboardArrowRight className="icon" />
            </li>
            <li>RENT</li>
            <li>AGENTS</li>
            <li className="no-border">NEW PROJECTS</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navtwo;