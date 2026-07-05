import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <div style={{
      position: "relative",
      padding: "4px",
      overflow: "hidden",
      width: "100vw",
      maxWidth: "100%",
      boxShadow: "0 4px 30px rgba(0, 242, 254, 0.3)"
    }}>
      {/*when we use navlink, Link, useNavigate()
     1) Link -> simple routing with custom style
     2) Navlink -> builten style with react
     3) UseNavigate -> when we don't need to interact with buttons
      */}

      <style>{`
        html, body {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          background-color: #ffffff;
          overflow-x: hidden; 
          width: 100%;
        }
        
        @keyframes rgbRotate {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        
        .nav-link:hover {
          color: #00f2fe !important;
          text-shadow: 0 0 15px #00f2fe, 0 0 30px #00f2fe;
          transform: scale(1.1);
        }
      `}</style>

      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        width: "150vw",
        height: "150vw",
        background: "conic-gradient(from 0deg, #ff0055, #00f2fe, #9b51e0, #ff0055)",
        animation: "rgbRotate 3s linear infinite",
        zIndex: 1,
        transformOrigin: "center"
      }}></div>

      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "18px 50px",
        backgroundColor: "#0d0e12",
        position: "relative",
        zIndex: 2,
        alignItems: "center",
        fontFamily: "'Segoe UI', Roboto, sans-serif"
      }}>

        <div style={{
          color: "#ff0055",
          fontWeight: "900",
          fontSize: "22px",
          letterSpacing: "2px",
          textShadow: "0 0 10px #ff0055"
        }}>
          NAVBAR
        </div>

        <div style={{ display: "flex", gap: "35px" }}>
          <NavLink to={'/'} className="nav-link" style={{ color: "#ffffff", textDecoration: "none", fontWeight: "700", fontSize: "16px", transition: "all 0.3s ease" }}>
            Home
          </NavLink>
          <NavLink to={'/about'} className="nav-link" style={{ color: "#ffffff", textDecoration: "none", fontWeight: "700", fontSize: "16px", transition: "all 0.3s ease" }}>
            About
          </NavLink>
          <NavLink to={'/Product'} className="nav-link" style={{ color: "#ffffff", textDecoration: "none", fontWeight: "700", fontSize: "16px", transition: "all 0.3s ease" }}>
            Products
          </NavLink>
          <NavLink to={'/Signup'} className="nav-link" style={{
            color: "#0d0e12",
            textDecoration: "none",
            fontWeight: "700",
            fontSize: "15px",
            backgroundColor: "#00f2fe",
            padding: "8px 20px",
            borderRadius: "6px",
            boxShadow: "0 0 15px #00f2fe",
            transition: "all 0.3s ease"
          }}>
            Signup
          </NavLink>
        </div>
      </nav>

    </div>
  )
}

export default Navbar