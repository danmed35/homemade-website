import riderPhone from '../assets/rider-phone.png';
import riderScreen from '../assets/rider-screen.png';
import './Landing.css';

const riderFeatures = [
  { title: 'Competitive Earnings', desc: 'Earn up to ₦150,000+ monthly with our fair pricing structure and bonus incentives' },
  { title: 'Flexible Schedule', desc: 'Work when you want. Accept jobs that fit your schedule and location' },
  { title: 'Instant Withdrawals', desc: 'Get paid instantly to your wallet. Withdraw your earnings anytime to your bank account' },
  { title: 'Insurance Coverage', desc: 'All riders are covered with comprehensive insurance for peace of mind' },
];

export default function ForRiders() {
  return (
    <section className="for-riders">
      <div className="for-riders-inner">
        <div className="for-riders-content animate-on-scroll animate-fade-left">
          <span className="section-tag tag-orange">For Riders</span>
          <h2>Earn While You Ride</h2>
          <h2 className="accent">Flexible Hours, Great Income</h2>
          <p className="section-desc">
            Join our fleet of verified riders and earn money on your own schedule. Whether you ride full-time or part-time, HomeMade gives you the freedom to work when you want.
          </p>
          <ul className="benefit-list">
            {riderFeatures.map((f, i) => (
              <li key={i}>
                <span className="benefit-icon orange">✓</span>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <button className="btn btn-primary">Become a Rider →</button>
        </div>
        <div className="for-riders-image animate-on-scroll animate-fade-right">
          <div className="phone-container">
            <img src={riderPhone} alt="" className="phone-frame" />
            <img src={riderScreen} alt="Rider app" className="phone-screen-img rider-screen" />
            <div className="floating-card rider-card">
              <span className="floating-icon">🏍️</span>
              <div>
                <strong>500+</strong>
                <p>Active Riders</p>
              </div>
            </div>
            <div className="floating-card rider-rating">
              <span className="floating-icon">⭐</span>
              <div>
                <strong>4.8/5</strong>
                <p>Rider satisfaction rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
