import { Link } from 'react-router-dom';
import './Landing.css';

export default function Footer() {
  return (
    <footer className="hm-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="hm-title">HomeMade</Link>
          <p>Nigeria's premier marketplace for authentic handmade products, connecting local sellers with buyers nationwide.</p>
          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="Instagram">📷</a>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <h4>Quick Links</h4>
            <a href="#">About Us</a>
            <a href="#">How It Works</a>
            <a href="#">Become a Seller</a>
            <a href="#download">Download App</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <Link to="/contact">Contact Us</Link>
            <a href="#">Shipping & Returns</a>
            <a href="#">FAQs</a>
          </div>
          <div>
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Seller Agreement</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 HomeMade. All rights reserved.</p>
        <div className="footer-bottom-socials">
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="Twitter">𝕏</a>
          <a href="#" aria-label="Instagram">📷</a>
        </div>
      </div>
    </footer>
  );
}
