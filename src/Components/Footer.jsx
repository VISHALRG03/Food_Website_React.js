import React from "react";
import "./Footer.css";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <h3>Food Delivery</h3>
        <p>Delicious food delivered to your door step.</p>

        <p className="copyright">
          &copy; {new Date().getFullYear()} Food Delivery. All right Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
