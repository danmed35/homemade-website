import './Landing.css';

const steps = [
  {
    number: 1,
    title: 'Browse & Discover',
    desc: 'Explore thousands of authentic products from verified sellers across Nigeria',
  },
  {
    number: 2,
    title: 'Add to Cart',
    desc: 'Select products from multiple sellers and add them all to your unified cart',
  },
  {
    number: 3,
    title: 'Choose Delivery',
    desc: 'Select HomeMade dispatch or external courier, then pay securely with your preferred method',
  },
  {
    number: 4,
    title: 'Track & Receive',
    desc: 'Track your order in real-time and receive your authentic Nigerian products',
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="how-header animate-on-scroll animate-fade-up">
        <h2>How It Works for Buyers</h2>
        <p>Four simple steps to get authentic Nigerian products delivered to your doorstep</p>
      </div>
      <div className="how-steps">
        {steps.map((s, i) => (
          <div className={`how-step animate-on-scroll animate-fade-up stagger-${i + 1}`} key={i}>
            <div className={`how-step-number how-step-${s.number}`}>{s.number}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
