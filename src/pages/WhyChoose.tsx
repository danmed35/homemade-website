import './Landing.css';

const features = [
  {
    emoji: '✅',
    title: 'Verified Sellers',
    desc: 'Shop with confidence. Every seller is thoroughly verified with KYC documentation and business credentials.',
    variant: 'orange' as const,
  },
  {
    emoji: '🚚',
    title: 'Flexible Delivery',
    desc: 'Choose between HomeMade dispatch with real-time tracking or trusted external courier partners.',
    variant: 'green' as const,
  },
  {
    emoji: '🛒',
    title: 'Multi-Seller Cart',
    desc: 'Shop from multiple sellers in one go. One cart, one checkout, multiple stores - seamless experience.',
    variant: 'orange' as const,
  },
  {
    emoji: '🔒',
    title: 'Secure Payments',
    desc: 'Pay safely with Paystack, Stripe, or Cash on Delivery. Your money is protected every step of the way.',
    variant: 'green' as const,
  },
  {
    emoji: '📍',
    title: 'Live Order Tracking',
    desc: 'Track your order from packaging to your doorstep with real-time updates and GPS tracking.',
    variant: 'orange' as const,
  },
  {
    emoji: '🤝',
    title: 'Support Local Artisans',
    desc: 'Connect directly with Nigerian craftspeople and support local businesses with every purchase.',
    variant: 'green' as const,
  },
];

export default function WhyChoose() {
  return (
    <section className="why-choose">
      <div className="section-header animate-on-scroll animate-fade-up">
        <h2>Why Choose HomeMade?</h2>
        <p>Everything you need for a seamless marketplace experience, built for Nigerians by Nigerians</p>
      </div>
      <div className="feature-grid">
        {features.map((f, i) => (
          <div className={`feature-card feature-${f.variant} animate-on-scroll animate-fade-up stagger-${(i % 3) + 1}`} key={i}>
            <div className="feature-icon">{f.emoji}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
