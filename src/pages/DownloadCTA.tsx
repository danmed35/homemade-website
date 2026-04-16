import downloadPhones from '../assets/download-phones.png';
import './Landing.css';

export default function DownloadCTA() {
  return (
    <section className="download-cta" id="download">
      <div className="download-decor">
        <div className="decor-circle"></div>
        <div className="decor-stars">
          {[...Array(8)].map((_, i) => (
            <span key={i} className="star">✦</span>
          ))}
        </div>
      </div>
      
      <div className="download-inner">
        <div className="download-content animate-on-scroll animate-fade-left">
          <h2>Download HomeMade Today</h2>
          <p className="download-desc">
            Join thousands of Nigerians buying and selling authentic handmade products. Available on iOS and Android.
          </p>
          
          <div className="download-buttons">
            <a href="#" className="store-btn">
              <span className="store-icon">🍎</span>
              <div className="store-text">
                <span className="store-label">Download on the</span>
                <strong>App Store</strong>
              </div>
            </a>
            <a href="#" className="store-btn">
              <span className="store-icon">▶️</span>
              <div className="store-text">
                <span className="store-label">Get it on</span>
                <strong>Google Play</strong>
              </div>
            </a>
          </div>
          
          <div className="download-features">
            <span>✓ Free to Download</span>
            <span>✓ Easy Setup</span>
          </div>
        </div>
        
        <div className="download-phones animate-on-scroll animate-fade-right">
          <img src={downloadPhones} alt="HomeMade App on phones" className="phones-img" />
        </div>
      </div>
    </section>
  );
}
