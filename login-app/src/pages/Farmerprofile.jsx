import React from "react";
import "./FarmerProfile.css";

function FarmerProfile() {
  return (
    <div className="body-container">
      <div className="profile-card">
        <img
          src="/public/akshay.jpg"
          alt="Farmer Profile"
          className="im"
        />

        <h2>Akshay Patil</h2>
        <p>👨‍🌾 Organic Farmer | 10+ Years in Agriculture</p>

        <div className="contact-info">
          <p>📍 Location: Gojore, Bhusawal</p>
          <p>📞 Phone: +91 7558722488</p>
          <p>✉️ Email: akshaympatil215721@gmail.com</p>
        </div>

        <div className="farm-info">
          <h3>🌱 Farm Specialization</h3>
          <p>✅ Organic Vegetables & Fruits</p>
          <p>✅ Sustainable Farming Practices</p>
          <p>✅ Dairy & Poultry Farming</p>
        </div>

        <div className="achievements">
          <h3>🏆 Achievements</h3>
          <ul>
            <li>🥇 Best Organic Farm Award - 2023</li>
            <li>🌾 1,000+ Acres of Cultivated Land</li>
            <li>🌍 Exporting to 5+ Countries</li>
          </ul>
        </div>

        <div className="social-links">
          <h3>🔗 Connect with Me</h3>
          <a
            href="https://st4.depositphotos.com/7149852/38907/i/1600/depositphotos_389070484-stock-photo-tractor-spraying-chemical-pesticides-sprayer.jpg"
            target="_blank"
            rel="noopener noreferrer"
            
          >
            🌐 Website
          </a>
          <a href="www.linkedin.com/in/akshay-patil2157"
          target="_blank"
          rel="noopener noreferrer"
          >
            📘 Linkedin</a>
          
          <a href="https://www.instagram.com/akshay_patil2157"
            target="_blank"
            rel="noopener noreferrer"
          >
            📷 Instagram
          </a>
        </div>
      </div>
    </div>
  );
}

export default FarmerProfile;