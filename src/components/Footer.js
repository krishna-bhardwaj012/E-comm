import React from "react";
import icon from "../assets/Icon.png";
import fb from "../assets/facebook.svg";
import tw from "../assets/twitter.svg";
import brands from "../assets/Brands.png";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Row */}
      <div className="footer-top">
        {/* Left Section: Logo + Description */}
        <div className="footer-column footer-brand">
          <div className="footer-logo">
            <img src={icon} alt="logo icon" className="footer-logo-icon" />
            E-Comm
          </div>
          <div className="footer-logo-section">
            <p className="brand-desc">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever.Since the 1500s, when an unknown printer.
            </p>
          </div>
        </div>

        {/* Middle Section: Follow Us */}
        <div className="footer-column">
          <h4>Follow Us</h4>
          <p className="follow-desc">
            Since the 1500s, when an unknown printer took a galley of type and
            scrambled.
          </p>
          <div className="social-icons">
            <img src={fb} alt="facebook" />
            <img src={tw} alt="twitter" />
          </div>
        </div>

        {/* Right Section: Contact */}
        <div className="footer-column">
          <h4>Contact Us</h4>
          <p>
            E-Comm, 4578
            <br />
            Marmora Road,
            <br />
            Glasgow D04 89GR
          </p>
        </div>
      </div>

      {/* Bottom Links Row */}
      <div className="footer-links">
        <div className="footer-column">
          <h4>Information</h4>
          <ul>
            <li>
              <a href="/about-us">About Us</a>
            </li>
            <li>
              <a href="/information">Information</a>
            </li>
            <li>
              <a href="/privacy-policy">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms-conditions">Terms & Conditions</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Service</h4>
          <ul>
            <li>
              <a href="/about-us">About Us</a>
            </li>
            <li>
              <a href="/information">Information</a>
            </li>
            <li>
              <a href="/privacy-policy">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms-conditions">Terms & Conditions</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>My Account</h4>
          <ul>
            <li>
              <a href="/about-us">About Us</a>
            </li>
            <li>
              <a href="/information">Information</a>
            </li>
            <li>
              <a href="/privacy-policy">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms-conditions">Terms & Conditions</a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Our Offers</h4>
          <ul>
            <li>
              <a href="/about-us">About Us</a>
            </li>
            <li>
              <a href="/information">Information</a>
            </li>
            <li>
              <a href="/privacy-policy">Privacy Policy</a>
            </li>
            <li>
              <a href="/terms-conditions">Terms & Conditions</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2018 Ecommerce theme by www.bisenbaev.com</p>
        <div className="payment-methods">
          <img src={brands} alt="payment methods" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
