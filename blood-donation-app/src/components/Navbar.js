import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <span>Blood Donation App</span>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/donors">Donor List</Link></li>
        <li><Link to="/register-donor">Register as Donor</Link></li>
        <li><Link to="/need-blood">Need Blood</Link></li>

        {!token ? (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Signup</Link></li>
          </>
        ) : (
          <li>
            {/* Logout as a link-style span */}
            <span 
              onClick={handleLogout} 
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: 500,
                cursor: "pointer",
                transition: "0.3s"
              }}
              onMouseEnter={(e) => e.target.style.borderBottom = "2px solid white"}
              onMouseLeave={(e) => e.target.style.borderBottom = "none"}
            >
              Logout
            </span>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
