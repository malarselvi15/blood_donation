import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* About */}
        <div className="footer-section">
          <h3>Blood Donation App</h3>
          <p>
            We connect blood donors with people in need. 
            Your single donation can save multiple lives.
          </p>
        </div>

        {/* Address */}
        <div className="footer-section">
          <h4>Address</h4>
          <p>Blood Care Center</p>
          <p>123 Health Street</p>
          <p>Chennai, Tamil Nadu – 600001</p>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: contact@bloodapp.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Emergency: 108</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 Blood Donation App | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
