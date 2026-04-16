import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { articles } from '../data/articles';
import './Blog.css';

export default function Blog() {
  const featuredPost = articles[0];
  const otherPosts = articles.slice(1);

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

  return (
    <div className="blog-page">
      <Header />

      {/* Hero / Featured */}
      <section className="blog-hero">
        <h1 className="animate-on-scroll animate-fade-up">Our Blog</h1>
        <p className="blog-hero-sub animate-on-scroll animate-fade-up stagger-1">
          Get the latest updates, tips, and insights from the HomeMade community
        </p>

        <Link to={`/blog/${featuredPost.slug}`} className="blog-featured animate-on-scroll animate-fade-up stagger-2">
          <div className="blog-featured-img">
            <img src={featuredPost.image} alt={featuredPost.title} />
          </div>
          <div className="blog-featured-content">
            <h2>{featuredPost.title}</h2>
            <p className="blog-featured-excerpt">{featuredPost.excerpt}</p>
            <div className="blog-featured-meta">
              <span className="blog-author">By {featuredPost.author}</span>
              <span className="blog-date">{featuredPost.date}</span>
            </div>
          </div>
        </Link>
      </section>

      {/* Post Grid */}
      <section className="blog-grid-section">
        <h2 className="blog-section-title animate-on-scroll animate-fade-up">Latest Articles</h2>
        <div className="blog-grid">
          {otherPosts.map((post, i) => (
            <Link
              to={`/blog/${post.slug}`}
              className={`blog-card animate-on-scroll animate-fade-up stagger-${(i % 3) + 1}`}
              key={post.slug}
            >
              <div className="blog-card-img">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="blog-card-content">
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <div className="blog-card-meta">
                  <span className="blog-author">By {post.author}</span>
                  <span className="blog-date">{post.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="blog-load-more animate-on-scroll animate-fade-up">
          <button className="btn-load-more">Load More Articles</button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
