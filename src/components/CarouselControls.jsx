import React from 'react';

const CarouselControls = ({ activeIndex, total, onPrev, onNext, onSelect }) => {
  return (
    <div className="controls-wrapper">
      <div className="controls-inner">
        {/* Previous Button */}
        <button 
          className="nav-btn nav-btn-prev" 
          onClick={onPrev}
          aria-label="Previous slide"
        >
          <svg viewBox="0 0 24 24">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        {/* Pagination Indicators */}
        <div className="pagination-dots">
          {Array.from({ length: total }).map((_, idx) => (
            <div
              key={idx}
              className={`pag-dot ${activeIndex === idx ? 'active' : ''}`}
              onClick={() => onSelect(idx)}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Next Button */}
        <button 
          className="nav-btn nav-btn-next" 
          onClick={onNext}
          aria-label="Next slide"
        >
          <svg viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CarouselControls;
