import sellerPhone from '../assets/seller-phone.png';
import sellerScreen from '../assets/seller-screen.png';
import './Landing.css';

const sellerFeatures = [
  { title: 'Team Management', desc: 'Add team members with role-based access - Managers, Sales Reps, Content Uploaders, and more' },
  { title: 'Analytics Dashboard', desc: 'Track sales, monitor performance, and make data-driven decisions to grow your business' },
  { title: 'Wholesale & Retail Pricing', desc: 'Set different prices for bulk buyers and individual customers automatically' },
  { title: 'Fast Payouts', desc: 'Get paid quickly with automated settlements to your bank account' },
];

export default function ForSellers() {
  return (
    <section className="for-sellers">
      <div className="for-sellers-inner">
        <div className="for-sellers-image animate-on-scroll animate-fade-left">
          <div className="phone-container">
            <img src={sellerPhone} alt="" className="phone-frame" />
            <img src={sellerScreen} alt="Seller app" className="phone-screen-img seller-screen" />
            <div className="floating-card seller-card">
              <span className="floating-icon">📈</span>
              <div>
                <strong>Grow Your Business</strong>
                <p>Join 2,500+ sellers reaching customers nationwide</p>
              </div>
            </div>
          </div>
        </div>
        <div className="for-sellers-content animate-on-scroll animate-fade-right">
          <span className="section-tag tag-orange">For Sellers</span>
          <h2>Turn Your Craft Into a Thriving Business</h2>
          <p className="section-desc">
            Reach thousands of buyers across Nigeria, manage your inventory with ease, and grow your revenue with our seller-friendly platform.
          </p>
          <ul className="benefit-list">
            {sellerFeatures.map((f, i) => (
              <li key={i}>
                <span className="benefit-icon green">✓</span>
                <div>
                  <strong>{f.title}</strong>
                  <p>{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <button className="btn btn-green">Start Selling Today →</button>
        </div>
      </div>
    </section>
  );
}
