import React from 'react';

const styles = {
  image: {
    width: '100%',
    height: '100vh', // Use full viewport height
    position: 'relative' as const,
  },
  info: {
    position: 'absolute' as const,
    top: '25%',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    textAlign: 'center' as const,
    gap: '1rem',
    width: '90%',
    maxWidth: '800px',
    padding: '1rem',
  },
  heading: {
    color: 'white',
    fontSize: '2rem',
    fontWeight: 600,
    lineHeight: 1.2,
  },
  butt: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    justifyContent: 'center',
    gap: '0.7rem',
  },
  buttonStyle: {
    padding: '0.6rem 1.4rem',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    backgroundColor: '#232323',
    color: '#ffffff',
  },
  searchBox: {
    marginTop: '2rem',
    background: 'rgba(34, 34, 34, 0.95)',
    padding: '1.5rem 1rem',
    borderRadius: '8px',
    width: '100%',
    boxSizing: 'border-box' as const,
  },
  searchRow: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '1rem',
    alignItems: 'center',
  },
  label: {
    color: '#bdbdbd',
    fontSize: '0.85rem',
    marginBottom: '0.3rem',
    textAlign: 'left' as const,
  },
  citySelect: {
    padding: '0.7rem',
    borderRadius: '5px',
    border: 'none',
    fontSize: '1rem',
    background: '#232323',
    color: 'white',
    appearance: 'none' as const,
    width: '100%',
  },
  locationInput: {
    padding: '0.7rem',
    borderRadius: '5px',
    fontSize: '1rem',
    color: 'white',
    border: '1px solid white',
    width: '100%',
    background: 'transparent',
  },
  findButton: {
    background: '#22b34c',
    color: 'white',
    fontWeight: 700,
    fontSize: '1.1rem',
    border: 'none',
    borderRadius: '5px',
    padding: '0.7rem 2rem',
    cursor: 'pointer',
    marginTop:'25px',
    whiteSpace: 'nowrap' as const,
  },
  linksRow: {
    marginTop: '1rem',
    color: '#bdbdbd',
    fontSize: '0.9rem',
    display: 'flex',
    flexWrap: 'wrap' as const,
    justifyContent: 'center',
    gap: '0.7rem',
  },
  link: {
    cursor: 'pointer',
    color: '#2196f3',
  },
};

const Image = () => {
  return (
    <div style={styles.image}>
      <img
        src="image4.jpg"
        alt=""
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      <div style={styles.info}>
        <div style={styles.heading}>Search Properties for Sale in Pakistan</div>

        <div style={styles.butt}>
          <button style={styles.buttonStyle}>BUY</button>
          <button style={styles.buttonStyle}>RENT</button>
          <button style={styles.buttonStyle}>PROJECTS</button>
        </div>

        <div style={styles.searchBox}>
          <div style={styles.searchRow}>
            {/* CITY Dropdown */}
            <div style={{ flex: '1 1 180px', display: 'flex', flexDirection: 'column' }}>
              <label style={styles.label}>CITY</label>
              <select style={styles.citySelect} defaultValue="Islamabad">
                <option>Islamabad</option>
                <option>Lahore</option>
                <option>Karachi</option>
              </select>
            </div>

            {/* LOCATION Input */}
            <div style={{ flex: '2 1 300px', display: 'flex', flexDirection: 'column' }}>
              <label style={styles.label}>LOCATION</label>
              <input type="text" placeholder="Enter Location" style={styles.locationInput} />
            </div>

            {/* FIND Button */}
            <div style={{ flex: '0 1 auto' }}>
              <button style={styles.findButton}>FIND</button>
            </div>
          </div>

          {/* Links */}
          <div style={styles.linksRow}>
            <span style={{ cursor: 'pointer' }}>&#9660; More Options</span>
            <span style={styles.link}>| Change Currency</span>
            <span style={styles.link}>| Change Area Unit</span>
            <span style={styles.link}>| Reset Search</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Image;
