import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { getArticleBySlug, getRelatedArticles, articles } from '../data/articles';
import authorImg from '../assets/blog-author.jpg';
import './BlogArticle.css';

export default function BlogArticle() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : articles[0];
  const relatedArticles = slug ? getRelatedArticles(slug, 4) : articles.slice(1, 5);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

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
  }, [slug]);

  if (!article) {
    return <Navigate to="/blog" replace />;
  }

  const currentIndex = articles.findIndex(a => a.slug === article.slug);
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : articles[articles.length - 1];
  const nextArticle = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : articles[0];

  return (
    <div className="blog-article-page">
      <Header />

      <section className="article-header">
        <div className="article-header-content">
          <div className="breadcrumb animate-on-scroll animate-fade-up">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/blog">Articles</Link>
            <span>/</span>
          </div>
          <h1 className="animate-on-scroll animate-fade-up stagger-1">{article.title}</h1>
        </div>
        <div className="article-hero-image animate-on-scroll animate-fade-up stagger-2">
          <img src={article.image} alt={article.title} />
        </div>
      </section>

      <article className="article-content">
        <div className="article-meta animate-on-scroll animate-fade-up">
          <div className="author-info">
            <img src={authorImg} alt={article.author} className="author-avatar" />
            <span className="author-name">{article.author}</span>
          </div>
          <div className="article-date">
            <span>{article.date}</span>
            <span className="read-time">{article.readTime}</span>
          </div>
        </div>

        <div className="article-body">
          <p className="lead animate-on-scroll animate-fade-up">{article.excerpt}</p>

          {article.content.slice(0, 3).map((paragraph, i) => (
            <div className="article-text animate-on-scroll animate-fade-up" key={i}>
              <p>{paragraph}</p>
            </div>
          ))}

          {article.quote && (
            <blockquote className="article-quote animate-on-scroll animate-fade-up">
              {article.quote}
            </blockquote>
          )}

          <div className="article-image animate-on-scroll animate-fade-up">
            <img src={article.image} alt={article.title} />
          </div>

          {article.content.slice(3).map((paragraph, i) => (
            <div className="article-text animate-on-scroll animate-fade-up" key={i + 3}>
              <p>{paragraph}</p>
            </div>
          ))}
        </div>

        <nav className="article-nav animate-on-scroll animate-fade-up">
          <div className="nav-prev">
            <Link to={`/blog/${prevArticle.slug}`} className="nav-btn">
              <span className="nav-arrow">←</span>
              <span>Previous</span>
            </Link>
            <span className="nav-title">{prevArticle.title}</span>
          </div>
          <div className="nav-next">
            <Link to={`/blog/${nextArticle.slug}`} className="nav-btn">
              <span>Next</span>
              <span className="nav-arrow">→</span>
            </Link>
            <span className="nav-title">{nextArticle.title}</span>
          </div>
        </nav>
      </article>

      <section className="related-articles">
        <h2 className="animate-on-scroll animate-fade-up">Related articles</h2>
        <div className="related-grid">
          {relatedArticles.map((relatedArticle, i) => (
            <Link
              to={`/blog/${relatedArticle.slug}`}
              className={`related-card animate-on-scroll animate-fade-up stagger-${i + 1}`}
              key={relatedArticle.slug}
            >
              <div className="related-image">
                <img src={relatedArticle.image} alt={relatedArticle.title} />
              </div>
              <h3>{relatedArticle.title}</h3>
              <p>{relatedArticle.excerpt}</p>
              <span className="related-author">By {relatedArticle.author}</span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
