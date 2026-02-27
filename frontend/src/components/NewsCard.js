import React from 'react';
import { Link } from 'react-router-dom';
import { formatDate } from '../utils/formatDate';
import './NewsCard.css';

const NewsCard = React.memo(({ news }) => {
  return (
    <div className="news-card">
      {news.image && (
        <img 
          src={news.image} 
          alt={news.title} 
          className="news-image"
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="news-content">
        <span className="news-category">{news.category}</span>
        <h3>{news.title}</h3>
        <p className="news-description">{news.description}</p>
        <div className="news-meta">
          <span className="news-date">{formatDate(news.publishedAt)}</span>
          <Link to={`/news/${news._id || news.id}`} className="read-more">
            Read More →
          </Link>
        </div>
      </div>
    </div>
  );
});

NewsCard.displayName = 'NewsCard';

export default NewsCard;
