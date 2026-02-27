import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Loader from '../components/Loader';
import { fetchNewsById } from '../services/api';
import { formatDate } from '../utils/formatDate';

const NewsDetail = () => {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        const data = await fetchNewsById(id);
        setNews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, [id]);

  // Clean up truncated content markers like "[+1584 chars]"
  const cleanContent = (content) => {
    if (!content) return '';
    return content.replace(/\[\+\d+\s*chars?\]/gi, '').trim();
  };

  if (loading) return <Loader />;
  if (error) return <div className="error">Error: {error}</div>;
  if (!news) return <div className="error">News not found</div>;

  return (
    <div className="news-detail-page">
      <div className="container">
        <Link to="/news" className="back-link">← Back to News</Link>
        
        <article className="news-article">
          {news.image && (
            <img src={news.image} alt={news.title} className="article-image" />
          )}
          
          <div className="article-header">
            <span className="article-category">{news.category}</span>
            <h1>{news.title}</h1>
            <div className="article-meta">
              <span className="article-date">{formatDate(news.publishedAt)}</span>
              {news.author && <span className="article-author">By {news.author}</span>}
            </div>
          </div>
          
          <div className="article-content">
            {news.description && (
              <p className="article-description">{news.description}</p>
            )}
            {news.content && (
              <div className="article-body">
                {cleanContent(news.content).split('\n').map((paragraph, index) => (
                  paragraph.trim() && <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}
            <a 
              href={news.sourceUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="read-full-article-btn"
            >
              Read Full Article at {news.source} →
            </a>
          </div>
          
          {news.source && (
            <div className="article-source">
              Source: <a href={news.sourceUrl} target="_blank" rel="noopener noreferrer">
                {news.source}
              </a>
            </div>
          )}
        </article>
      </div>
    </div>
  );
};

export default NewsDetail;
