import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h3>New Choice Interior</h3>
          <p>
            We design modern, luxury and functional interiors for homes and
            offices with premium quality and trusted service.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Projects</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>📍 Noida sector 81, India</p>
          <p>📞 +91 9811835066</p>
          <p>✉️ ncimitesh@gmail.com</p>
        </div>
        <div className="footer-bottom">
  <p>
    GSTIN No: <strong>09AFTPC9884J1ZH</strong> <br />
    UDYAM Reg No: <strong>UDYAM-UP-29-0069667</strong>
  </p>
</div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} New Choice Interior. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
