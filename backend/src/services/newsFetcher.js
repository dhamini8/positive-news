const axios = require('axios');
const { NEWS_API_KEY } = require('../config/env');

// Fetch news from NewsAPI
const fetchNewsFromAPI = async (query = 'positive OR inspiring OR success', category = null) => {
  try {
    const baseUrl = 'https://newsapi.org/v2/everything';

    const params = {
      apiKey: NEWS_API_KEY,
      q: query,
      language: 'en',
      sortBy: 'publishedAt',
      pageSize: 50,
    };

    if (category) {
      params.category = category;
    }

    const response = await axios.get(baseUrl, { params });

    if (response.data.status === 'ok') {
      return response.data.articles;
    }

    return [];
  } catch (error) {
    console.error('Error fetching news from API:', error.message);
    return [];
  }
};

// Fetch broad news to be filtered by our pipeline
const fetchPositiveNews = async () => {
  try {
    // Reduced queries to avoid rate limits - only 2 queries instead of 6
    const queries = [
      // Broad positive news query
      'inspiring OR "human spirit" OR kindness OR success OR victory OR breakthrough -crime -death -murder',
      // Tech & environment query
      'technology OR innovation OR environment OR "clean energy" OR "medical breakthrough"'
    ];

    const allArticles = [];

    // Fetch news for each broad query
    for (const query of queries) {
      const articles = await fetchNewsFromAPI(query);
      allArticles.push(...articles);
    }

    // Remove duplicates based on title
    const uniqueArticles = allArticles.filter(
      (article, index, self) =>
        index === self.findIndex((a) => a.title === article.title)
    );

    return uniqueArticles;
  } catch (error) {
    console.error('Error fetching candidate news:', error.message);
    return [];
  }
};

// Format article for database
const formatArticle = (article) => {
  return {
    title: article.title,
    description: article.description || '',
    content: article.content || article.description || '',
    image: article.urlToImage || '',
    source: article.source?.name || 'Unknown',
    sourceUrl: article.url,
    author: article.author || 'Unknown',
    publishedAt: new Date(article.publishedAt),
  };
};

module.exports = {
  fetchNewsFromAPI,
  fetchPositiveNews,
  formatArticle,
};
