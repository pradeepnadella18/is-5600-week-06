// src/components/CardList.jsx
import React, { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';

const CardList = ({ data }) => {
  const limit = 10;

  // All products currently being considered (after filtering)
  const [filteredData, setFilteredData] = useState(data);

  // Current offset into filteredData
  const [offset, setOffset] = useState(0);

  // Actual slice of products shown on the page
  const [products, setProducts] = useState(filteredData.slice(0, limit));

  // Whenever filteredData or offset changes, update current page products
  useEffect(() => {
    setProducts(filteredData.slice(offset, offset + limit));
  }, [filteredData, offset, limit]);

  // --- Filtering by tags ---
  const filterTags = (searchTerm) => {
    const term = searchTerm.trim().toLowerCase();

    // If the search is empty, reset to all data
    if (!term) {
      setFilteredData(data);
      setOffset(0);
      return;
    }

    const filtered = data.filter((product) => {
      if (!product.tags) return false;
      // Check if ANY tag includes the term (case-insensitive)
      return product.tags.some((tag) =>
        tag.toLowerCase().includes(term)
      );
    });

    // Update filtered data and reset pagination to the first page
    setFilteredData(filtered);
    setOffset(0);
  };

  // --- Pagination (single handler) ---
  const handlePaginate = (direction) => {
    setOffset((currentOffset) => {
      let newOffset =
        direction === 'next'
          ? currentOffset + limit
          : currentOffset - limit;

      // Prevent going before the first page
      if (newOffset < 0) {
        newOffset = 0;
      }

      // Prevent going past the end
      if (newOffset >= filteredData.length) {
        return currentOffset;
      }

      return newOffset;
    });
  };

  const isAtStart = offset === 0;
  const isAtEnd = offset + limit >= filteredData.length;

  return (
    <div className="cf pa2">
      {/* Search box above the cards */}
      <div className="mt2 mb3">
        <Search handleSearch={filterTags} />
      </div>

      {/* Cards */}
      <div className="mt2 mb2">
        {products.length === 0 ? (
          <p className="tc">No products match that tag.</p>
        ) : (
          products.map((product) => (
            <Card key={product.id} {...product} />
          ))
        )}
      </div>

      {/* Pagination Buttons */}
      <div className="flex items-center justify-center pa4">
        <Button
          text="Previous"
          handleClick={() => handlePaginate('prev')}
          disabled={isAtStart}
        />
        <Button
          text="Next"
          handleClick={() => handlePaginate('next')}
          disabled={isAtEnd}
        />
      </div>
    </div>
  );
};

export default CardList;
