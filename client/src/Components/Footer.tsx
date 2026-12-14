import React from "react";
import { Row, Col } from "antd";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <div className="site-footer" style={{ backgroundColor: "#E8F0F8" }}>
      <Row gutter={32}>
        {/* Logo and Description */}
        <Col xs={24} md={8}>
         <div className="d-center">
          <img src="/HiveChatLogo.png" width={41.8}/>
          <h2   style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  background: "linear-gradient(40deg, #8e45abff, #6AC4FA)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontFamily: "Poppins",
                }}>HiveChat</h2>
        </div>
          <p style={{ marginTop: 12, color: "#45629bff" }}>
            HiveChat helps you stay connected with real-time messaging, create custom chat rooms, 
            and enjoy interactive features like file sharing and typing indicators.
          </p>
        </Col>

        {/* Helpful Links */}
        <Col xs={24} md={8}>
          <h4 >Explore</h4>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "16px", lineHeight: "28px" }}>
            <li><Link to="/features" style={{ color: "#45629bff", textDecoration: "none" }}>Features</Link></li>
            <li><Link to="/rooms" style={{ color: "#45629bff", textDecoration: "none" }}>Chat Rooms</Link></li>
            <li><Link to="/file-sharing" style={{ color: "#45629bff", textDecoration: "none" }}>File Sharing</Link></li>
            <li><Link to="/faqs" style={{ color: "#45629bff", textDecoration: "none" }}>FAQs</Link></li>
            <li><Link to="/articles" style={{ color: "#45629bff", textDecoration: "none" }}>Guides</Link></li>
          </ul>
        </Col>

        {/* Social Media & Contact */}
        <Col xs={24} md={8}>
          <h4>HiveChat</h4>
          <ul style={{ listStyle: "none", padding: 0, fontSize: "16px", lineHeight: "28px" }}>
            <li><Link to="/about" style={{ color: "#45629bff", textDecoration: "none" }}>About</Link></li>
            <li><Link to="/contact" style={{ color: "#45629bff", textDecoration: "none" }}>Contact</Link></li>
            <li><Link to="/privacy" style={{ color: "#45629bff", textDecoration: "none" }}>Privacy Policy</Link></li>
            <li><Link to="/terms" style={{ color: "#45629bff", textDecoration: "none" }}>Terms</Link></li>
          </ul>
          <p>Email: <a href="mailto:contact@hivechat.me" style={{ color: "#45629bff", textDecoration: "none" }}>contact@hivechat.me</a></p>
        </Col>
      </Row>

      <hr style={{ margin: "32px 0", borderColor: "white" }} />

      <p style={{ textAlign: "center", color: "#45629bff", fontSize: "14px" }}>
        Illustrations by <a href="https://storyset.com" target="_blank" rel="noreferrer">Storyset</a>;
icons by <a href="https://www.flaticon.com" target="_blank" rel="noreferrer">Flaticon</a>.
      </p>

      <p style={{ textAlign: "center", color: "#45629bff", fontSize: "14px" }}>
        © {new Date().getFullYear()} HiveChat. All rights reserved.
      </p>
    </div>
  );
};

export default Footer;
