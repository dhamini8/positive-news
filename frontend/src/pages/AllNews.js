import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import NewsCard from '../components/NewsCard';
import Loader from '../components/Loader';
import { fetchNews } from '../services/api';
import './NewsGrid.css';

const AllNews = () => {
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

  // Initial load
  useEffect(() => {
    const loadInitialNews = async () => {
      try {
        setLoading(true);
        const data = await fetchNews(1, 20);
        setNews(data);
        if (data.length < 20) setHasMore(false);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadInitialNews();
  }, []);

  // Fetch more news when scrolled to bottom
  const loadMoreNews = useCallback(async () => {
    if (!hasMore || loading || fetchingMore) return;
    
    setFetchingMore(true);
    try {
      const nextPage = page + 1;
      const data = await fetchNews(nextPage, 20);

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
  }, [hasMore, loading, fetchingMore, page]);

  useEffect(() => {
    if (inView) {
      loadMoreNews();
    }
  }, [inView, loadMoreNews]);

  const newsCards = useMemo(() => {
    return news.map((item) => (
      <NewsCard key={item._id || item.id} news={item} />
    ));
  }, [news]);

  if (loading && page === 1) return <Loader />;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="all-news-page">
      <div className="container">
        <h1>All News</h1>

        <div className="news-grid">
          {newsCards}
        </div>

        {hasMore && (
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

export default AllNews;
