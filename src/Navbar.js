import React from 'react';
import { Link } from 'react-router-dom';
import logo2 from './logo2.png';
import { IoPersonCircle } from "react-icons/io5";
import { FaOpencart } from "react-icons/fa";


const Navbar = () => {
  const navbarStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    backgroundColor: 'white',
    color: '#090101ff',
    height: "8vh",
    position: 'sticky',   
    top: 0,             
  };

  const navLinks = {
    display: 'flex',
    gap: '25px',
    alignItems: 'center',
  };

  const linkStyle = {
    color: 'black',
    textDecoration: 'none',
    fontSize: "18px",
  };

  const userIconStyle = {
    fontSize: "22px",
    color: "black",
    cursor: "pointer",
  };

  return (
    <nav style={navbarStyle}>
      <div>
        <img src={logo2} alt='Logo2' style={{ height: "50px" }} />
      </div>
      <div style={navLinks}>
        <Link to="/Mattresses" style={linkStyle}>Mattresses</Link>
        <Link to="/ProtectorPillows" style={linkStyle}>Protectors & Pillows</Link>
        <Link to="/Emmabed" style={linkStyle}>Emma Bed</Link>
        <Link to="/GlobalAwards" style={linkStyle}>Global Awards</Link>
        <Link to="/Aboutus" style={linkStyle}>Aboutus</Link>
        <Link to="/EmmaTechnology" style={linkStyle}>Emma Technology</Link>
        <Link to="/FAQs" style={linkStyle}>FAQs</Link>
        <Link to="/FAQs" style={linkStyle}><IoPersonCircle /></Link>
         <Link to="/FAQs" style={linkStyle}><FaOpencart /></Link>
     
       
      </div>
    </nav>
  );
};

export default Navbar;
