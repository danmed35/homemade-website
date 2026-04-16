import { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import contactHero from '../assets/contact-hero.jpg';
import './Contact.css';

const contactInfo = [
  {
    icon: '✉️',
    title: 'Email us directly',
    value: 'support@homemade.ng',
    isLink: true,
  },
  {
    icon: '🕐',
    title: 'Office Hours',
    value: 'Monday–Saturday, 8 AM – 8 PM',
    isLink: false,
  },
  {
    icon: '📞',
    title: 'Call Us',
    value: '+234 901 234 5678',
    isLink: false,
  },
  {
    icon: '💬',
    title: '24/7 WhatsApp',
    value: '+234 901 234 5678',
    isLink: false,
  },
  {
    icon: '💼',
    title: 'Investor Relations',
    value: 'investors@homemade.ng',
    isLink: true,
  },
  {
    icon: '🤝',
    title: 'Media & Partnerships',
    value: 'partnerships@homemade.ng',
    isLink: true,
  },
];

const faqs = [
  {
    question: 'Who can become a Homemade Rider?',
    answer: 'Anyone 18 years or older with a valid driver\'s license, a motorcycle or bicycle, and a smartphone can apply to become a HomeMade rider. You\'ll need to pass a background check and complete our onboarding training program. We provide delivery bags, branded uniforms, and ongoing support to help you succeed. Riders can work flexible hours and earn competitive pay with bonuses for high performance.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Once your order is confirmed, you can track it in real-time through the HomeMade app. Go to "My Orders" and tap on your active order to see live GPS tracking of your rider. You\'ll receive push notifications when your order is being prepared, picked up, and when the rider is approaching your location. You can also contact your rider directly through the app if needed.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept multiple payment methods for your convenience: credit and debit cards (Visa, Mastercard, Verve), bank transfers, Paystack, Flutterwave, mobile money, and cash on delivery. You can also add HomeMade wallet credits for faster checkout. All online payments are secured with bank-level encryption.',
  },
  {
    question: 'How do I become a seller on HomeMade?',
    answer: 'Getting started is easy! Download the HomeMade Seller app or visit our website to register. You\'ll need to provide business information, complete KYC verification with a valid ID, and upload photos of your products. Our team reviews applications within 24-48 hours. Once approved, you can set up your store, add products with photos and descriptions, set your own prices, and start receiving orders immediately.',
  },
  {
    question: 'What areas does HomeMade deliver to?',
    answer: 'HomeMade currently operates in major cities across Nigeria including Lagos, Abuja, Port Harcourt, Ibadan, and Kano. We\'re rapidly expanding to more locations. Enter your delivery address in the app to check if we serve your area. Delivery times and fees vary based on distance and traffic conditions.',
  },
  {
    question: 'How do I report an issue with my order?',
    answer: 'If you experience any issues with your order, go to "My Orders" in the app, select the order, and tap "Report Issue". You can report missing items, wrong items, quality concerns, or delivery problems. Our customer support team is available 24/7 via in-app chat, WhatsApp, or phone. We aim to resolve all issues within 24 hours and offer refunds or re-delivery when appropriate.',
  },
  {
    question: 'Are there any subscription plans available?',
    answer: 'Yes! HomeMade Premium gives you unlimited free deliveries, priority support, exclusive discounts, and early access to new features for a low monthly fee. We also offer HomeMade Business plans for companies that need regular deliveries with invoicing, multiple user accounts, and dedicated account management. Contact our sales team for custom enterprise solutions.',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <div className="contact-page">
      <Header />

      {/* Hero Banner */}
      <section className="contact-hero">
        <div className="contact-hero-bg">
          <img src={contactHero} alt="" />
          <div className="contact-hero-overlay" />
        </div>
        <div className="contact-hero-content animate-on-scroll animate-fade-up">
          <h1>Need Help or Have Questions? Contact Homemade.</h1>
          <p>Our team is available 24/7 to assist with bookings, support, complaints, investment or partnership inquiries.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="contact-inner">
          {/* Contact Form */}
          <div className="contact-form-wrapper animate-on-scroll animate-fade-left">
            <h2>Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
              <textarea
                placeholder="Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
              />
              <button type="submit" className="btn-submit">Send Message</button>
            </form>
          </div>

          {/* Get In Touch */}
          <div className="contact-info-wrapper animate-on-scroll animate-fade-right">
            <h2>Get In Touch</h2>
            <div className="contact-info-grid">
              {contactInfo.slice(0, 2).map((info, i) => (
                <div className="contact-info-card" key={i}>
                  <div className="contact-info-icon">{info.icon}</div>
                  <div className="contact-info-content">
                    <strong>{info.title}</strong>
                    {info.isLink ? (
                      <a href={`mailto:${info.value}`}>{info.value}</a>
                    ) : (
                      <p>{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
              {contactInfo.slice(2, 4).map((info, i) => (
                <div className="contact-info-card" key={i + 2}>
                  <div className="contact-info-icon">{info.icon}</div>
                  <div className="contact-info-content">
                    <strong>{info.title}</strong>
                    <p>{info.value}</p>
                  </div>
                </div>
              ))}
              {contactInfo.slice(4, 6).map((info, i) => (
                <div className="contact-info-card" key={i + 4}>
                  <div className="contact-info-icon">{info.icon}</div>
                  <div className="contact-info-content">
                    <strong>{info.title}</strong>
                    {info.isLink ? (
                      <a href={`mailto:${info.value}`}>{info.value}</a>
                    ) : (
                      <p>{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="contact-info-card contact-info-full">
                <div className="contact-info-icon">📍</div>
                <div className="contact-info-content">
                  <strong>Visit Our Office</strong>
                  <p>123 Innovation Drive, Victoria Island, Lagos, Nigeria</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-inner">
          <div className="faq-header animate-on-scroll animate-fade-up">
            <h2>Frequently Asked Questions</h2>
            <p>Get answers to common questions about HomeMade</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, i) => (
              <div
                className={`faq-item animate-on-scroll animate-fade-up stagger-${i + 1} ${openFaq === i ? 'open' : ''}`}
                key={i}
              >
                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">{openFaq === i ? '−' : '+'}</span>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="faq-more animate-on-scroll animate-fade-up">
            <button className="btn-load-questions">Load More Questions</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
