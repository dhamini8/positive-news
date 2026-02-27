import React from 'react';
import { Link } from 'react-router-dom';
import NewsCard from '../components/NewsCard';

const Landing = () => {
  const featuredNews = [
    {
      id: 1,
      title: 'Local Community Comes Together to Clean Parks',
      description: 'Volunteers from across the city united for a day of environmental action.',
      category: 'Community',
      image: '/images/community.jpg',
      publishedAt: '2026-01-05'
    },
    {
      id: 2,
      title: 'New Renewable Energy Initiative Launches',
      description: 'A groundbreaking solar project promises to power 10,000 homes.',
      category: 'Environment',
      image: '/images/solar.jpg',
      publishedAt: '2026-01-04'
    },
    {
      id: 3,
      title: 'Students Win National Innovation Award',
      description: 'Young inventors create device to help visually impaired.',
      category: 'Innovation',
      image: '/images/innovation.jpg',
      publishedAt: '2026-01-03'
    }
  ];

  return (
    <div className="landing-page">
      <section className="hero">
        <div className="container">
          <h1>Welcome to Positive News</h1>
          <p>Discover inspiring stories that make a difference</p>
          <Link to="/news" className="cta-button">Explore All News</Link>
        </div>
      </section>

      <section className="featured-news">
        <div className="container">
          <h2>Featured Stories</h2>
          <div className="news-grid">
            {featuredNews.map((news) => (
              <NewsCard key={news.id} news={news} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
