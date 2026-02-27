import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import NewsCard from '../components/NewsCard';
import Loader from '../components/Loader';
import { fetchNewsByCategory } from '../services/api';
import './NewsGrid.css';

const CategoryNews = () => {
  const { category } = useParams();
  const [news, setNews] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [fetchingMore, setFetchingMore] = useState(false);
  const [error, setError] = useState(null);

  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: '200px',
    triggerOnce: false,
  });

  // Reset state when category changes
  useEffect(() => {
    setNews([]);
    setPage(1);
    setHasMore(true);
    setLoading(true);
    setError(null);
  }, [category]);

  // Initial load for category
  useEffect(() => {
    const loadInitialNews = async () => {
      try {
        setLoading(true);
        const data = await fetchNewsByCategory(category, 1, 20);
        setNews(data);
        if (data.length < 20) setHasMore(false);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadInitialNews();
  }, [category]);

  // Fetch more news
  const loadMoreNews = useCallback(async () => {
    if (!hasMore || loading || fetchingMore) return;
    
    setFetchingMore(true);
    try {
      const nextPage = page + 1;
      const data = await fetchNewsByCategory(category, nextPage, 20);

      if (data.length === 0) {
        setHasMore(false);
      } else {
        setNews((prev) => [...prev, ...data]);
        setPage(nextPage);
        if (data.length < 20) setHasMore(false);
      }
    } catch (err) {
      console.error("Error fetching more news:", err);
    } finally {
      setFetchingMore(false);
    }
  }, [hasMore, loading, fetchingMore, page, category]);

  useEffect(() => {
    if (inView) {
      loadMoreNews();
    }
  }, [inView, loadMoreNews]);

  const newsCards = useMemo(() => {
    if (news.length === 0) return <p>No news found in this category.</p>;
    return news.map((item) => (
      <NewsCard key={item._id || item.id} news={item} />
    ));
  }, [news]);

  if (loading && page === 1) return <Loader />;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="category-news-page">
      <div className="container">
        <h1>{category.charAt(0).toUpperCase() + category.slice(1)} News</h1>

        <div className="news-grid">
          {newsCards}
        </div>

        {hasMore && news.length > 0 && (
          <div ref={ref} className="load-more-spinner">
            {fetchingMore && <Loader />}
          </div>
        )}

        {!hasMore && news.length > 0 && (
          <p className="end-message">You've reached the end of the news.</p>
        )}
      </div>
    </div>
  );
};

export default CategoryNews;
