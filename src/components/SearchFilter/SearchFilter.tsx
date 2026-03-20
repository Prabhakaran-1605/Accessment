import React from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setFilter, setSearchTerm } from '../../features/posts/postsSlice';
import './SearchFilter.css';

const SearchFilter: React.FC = () => {
  const dispatch = useAppDispatch();
  const { filter, searchTerm } = useAppSelector((state) => state.posts);

  return (
    <div className="search-filter-container">
      <div className="search-filter-inner">

        <input
          type="text"
          placeholder="Search posts..."
          value={searchTerm}
          onChange={(e) => dispatch(setSearchTerm(e.target.value))}
          className="search-input"
        />

        <div className="filter-buttons">

          <button
            onClick={() => dispatch(setFilter('all'))}
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          >
            All
          </button>

          <button
            onClick={() => dispatch(setFilter('newest'))}
            className={`filter-btn ${filter === 'newest' ? 'active' : ''}`}
          >
            Newest
          </button>

          <button
            onClick={() => dispatch(setFilter('popular'))}
            className={`filter-btn ${filter === 'popular' ? 'active' : ''}`}
          >
            Popular
          </button>

        </div>
      </div>
    </div>
  );
};

export default SearchFilter;