import './Landing.css';

const testimonials = [
  {
    initials: 'AN',
    name: 'Maxin Will',
    role: 'Product Manager',
    text: 'HomeMade has completely changed how I shop for authentic Nigerian crafts. The verified sellers give me confidence in every purchase, and delivery is always on time.',
    color: '#ffc7d4',
  },
  {
    initials: 'OB',
    name: 'Chioma Adeyemi',
    role: 'Fashion Designer',
    text: 'As a seller, HomeMade gave me access to thousands of buyers I could never reach on my own. My revenue has tripled since joining the platform.',
    color: '#c7e0ff',
  },
  {
    initials: 'EK',
    name: 'Emeka Okafor',
    role: 'Small Business Owner',
    text: 'The multi-seller cart feature is genius. I can shop from different craftspeople and check out once. It makes supporting local artisans so much easier.',
    color: '#d4ffc7',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="section-header animate-on-scroll animate-fade-up">
        <h2>Loved by Buyers &amp; Sellers</h2>
        <p>Join thousands of satisfied customers and successful sellers</p>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((t, i) => (
          <div className={`testimonial-card animate-on-scroll animate-fade-up stagger-${i + 1}`} key={i}>
            <div className="testimonial-stars">★★★★★</div>
            <p className="testimonial-text">{t.text}</p>
            <div className="testimonial-author">
              <div className="testimonial-avatar" style={{ background: t.color }}>{t.initials}</div>
              <div>
                <strong>{t.name}</strong>
                <p>{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
