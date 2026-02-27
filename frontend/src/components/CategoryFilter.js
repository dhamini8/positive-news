import React from 'react';
import { Link } from 'react-router-dom';

const CategoryFilter = ({ activeCategory }) => {
  const categories = [
    'All',
    'Technology',
    'Environment',
    'Health',
    'Education',
    'Community',
    'Innovation'
  ];

  return (
    <div className="category-filter">
      {categories.map((category) => (
        <Link
          key={category}
          to={category === 'All' ? '/news' : `/category/${category.toLowerCase()}`}
          className={`category-btn ${activeCategory === category ? 'active' : ''}`}
        >
          {category}
        </Link>
      ))}
    </div>
  );
};

export default CategoryFilter;
