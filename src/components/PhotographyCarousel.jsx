import React, { useRef, useState, useEffect, useMemo } from 'react';
import PhotographyCard from './PhotographyCard';

const PhotographyCarousel = ({
  categories,
  virtualIndex,
  isTransitioning,
  onTransitionEnd,
  onCardClick,
  onPrev,
  onNext
}) => {
  const trackRef = useRef(null);
  const [cardStep, setCardStep] = useState(235);
  
  // Drag & Swipe tracking
  const dragStartX = useRef(0);
  const isDragging = useRef(false);
  const hasMoved = useRef(false);

  // Extend categories into 5 repeating sets for infinite looping headroom
  const extendedCategories = useMemo(() => {
    const sets = [0, 1, 2, 3, 4];
    return sets.flatMap((setIdx) =>
      categories.map((cat, catIdx) => ({
        ...cat,
        virtualIndex: setIdx * categories.length + catIdx,
        uniqueKey: `set-${setIdx}-${cat.id}`,
        categoryIndex: catIdx
      }))
    );
  }, [categories]);

  // Dynamically compute exact card width + gap on mount and resize
  useEffect(() => {
    const updateCardStep = () => {
      if (trackRef.current && trackRef.current.children.length > 0) {
        const firstCard = trackRef.current.children[0];
        const cardRect = firstCard.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(trackRef.current);
        const gap = parseFloat(computedStyle.gap) || 20;
        if (cardRect.width > 0) {
          setCardStep(cardRect.width + gap);
        }
      }
    };

    updateCardStep();
    window.addEventListener('resize', updateCardStep);
    return () => window.removeEventListener('resize', updateCardStep);
  }, []);

  // Touch handlers
  const handleTouchStart = (e) => {
    dragStartX.current = e.targetTouches[0].clientX;
    hasMoved.current = false;
  };

  const handleTouchMove = (e) => {
    const deltaX = dragStartX.current - e.targetTouches[0].clientX;
    if (Math.abs(deltaX) > 10) {
      hasMoved.current = true;
    }
  };

  const handleTouchEnd = (e) => {
    const endX = e.changedTouches[0].clientX;
    const deltaX = dragStartX.current - endX;
    if (deltaX > 40) {
      onNext();
    } else if (deltaX < -40) {
      onPrev();
    }
  };

  // Mouse Drag handlers
  const handleMouseDown = (e) => {
    dragStartX.current = e.clientX;
    isDragging.current = true;
    hasMoved.current = false;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const deltaX = dragStartX.current - e.clientX;
    if (Math.abs(deltaX) > 8) {
      hasMoved.current = true;
    }
  };

  const handleMouseUp = (e) => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const deltaX = dragStartX.current - e.clientX;
    if (deltaX > 40) {
      onNext();
    } else if (deltaX < -40) {
      onPrev();
    }
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
  };

  const handleCardClick = (vIdx) => {
    if (hasMoved.current) return; // Prevent click navigation during drag
    onCardClick(vIdx);
  };

  const cardShift = -(virtualIndex * cardStep);

  return (
    <div className="travel-carousel-container">
      <div 
        className="travel-carousel-viewport"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        <div 
          ref={trackRef}
          className="travel-carousel-track"
          onTransitionEnd={onTransitionEnd}
          style={{
            transform: `translateX(${cardShift}px)`,
            transition: isTransitioning
              ? 'transform 0.85s cubic-bezier(0.25, 1, 0.3, 1)'
              : 'none'
          }}
        >
          {extendedCategories.map((item) => (
            <PhotographyCard
              key={item.uniqueKey}
              category={item}
              isActive={item.virtualIndex === virtualIndex}
              onClick={() => handleCardClick(item.virtualIndex)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PhotographyCarousel;
