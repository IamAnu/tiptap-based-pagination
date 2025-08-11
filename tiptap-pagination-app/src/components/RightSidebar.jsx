import React from 'react';

const RightSidebar = ({ currentPage, onPageSelect }) => {
  const handlePageClick = (pageNumber) => {
    onPageSelect(pageNumber);
  };

  return (
    <div className="right-sidebar">
      <h3>Page Navigation</h3>
      <div className="page-buttons">
        {Array.from({ length: 10 }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => handlePageClick(index + 1)}
            className={currentPage === index + 1 ? 'active' : ''}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RightSidebar;