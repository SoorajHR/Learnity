import React from "react";
import "./Footer.css";
import logo from "../../assets/logo.png";

import FacebookIcon from "@mui/icons-material/Facebook";
import YouTubeIcon from "@mui/icons-material/YouTube";
import InstagramIcon from "@mui/icons-material/Instagram";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <img src={logo} alt="Learnity Logo" className="footer-logo" />
      </div>

      <div className="footer-center">
        <p>© 2026 Learnity. All rights reserved.</p>
      </div>

      <div className="footer-right">
        <ul>
          <li>
            <FacebookIcon />
          </li>
          <li>
            <YouTubeIcon />
          </li>
          <li>
            <InstagramIcon />
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
