import hero1 from '../assets/hero1.png';
import hero2 from '../assets/hero2.png';
import hero3 from '../assets/hero3.png';
import Stats from './Stats';
import './Landing.css';

export default function Hero() {
  return (
    <section className="hm-hero-wrapper">
      <div className="hm-hero">
        <div className="hm-hero-left">
          <div className="hm-badge">
            <span className="hm-badge-icon">🛒</span>
            Nigeria's Trusted Marketplace
          </div>
          <h1 className="hm-h1">
            <span className="hm-h1-line1">Connect. Shop. Thrive.</span>
            <span className="hm-h1-line2">From Local to Global</span>
          </h1>
          <p className="hm-sub">Discover authentic Nigerian crafts, connect with verified local sellers, and enjoy seamless delivery across the nation. Your marketplace for quality handmade products.</p>
          <div className="hm-actions">
            <button className="btn btn-primary">🍎 Download App</button>
            <button className="btn btn-outline">Start Selling</button>
          </div>
          <Stats />
        </div>
        <div className="hm-hero-right">
          <div className="hm-stack">
            <img src={hero1} alt="Nigerian seller" className="hm-img hm-img-tall" />
            <div className="hm-column">
              <img src={hero2} alt="Artisan crafts" className="hm-img" />
              <img src={hero3} alt="Happy customer" className="hm-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}