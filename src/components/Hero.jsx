import React, { useState, useEffect, useCallback } from 'react';
import { photographyCategories } from './photographyData';
import PhotographyCarousel from './PhotographyCarousel';
import CarouselControls from './CarouselControls';

const N = photographyCategories.length;
const BASE_INDEX = 2 * N; // Set 2 as the center reference (index 14 for 7 categories)

const Hero = () => {
  const [virtualIndex, setVirtualIndex] = useState(BASE_INDEX);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [bg1, setBg1] = useState(photographyCategories[0].image);
  const [bgPos1, setBgPos1] = useState(photographyCategories[0].bgPosition || 'center 15%');
  const [bg2, setBg2] = useState('');
  const [bgPos2, setBgPos2] = useState('center 15%');
  const [activeLayer, setActiveLayer] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Canonical active category index (0 to N-1)
  const activeIndex = ((virtualIndex % N) + N) % N;

  const goToVirtual = useCallback((targetVirtual) => {
    setIsTransitioning(true);
    setVirtualIndex(targetVirtual);
  }, []);

  const handlePrev = useCallback(() => {
    goToVirtual(virtualIndex - 1);
  }, [goToVirtual, virtualIndex]);

  const handleNext = useCallback(() => {
    goToVirtual(virtualIndex + 1);
  }, [goToVirtual, virtualIndex]);

  // Direct category selection using shortest circular path
  const handleSelect = useCallback((targetCategoryIndex) => {
    const currentCategoryIndex = ((virtualIndex % N) + N) % N;
    let diff = targetCategoryIndex - currentCategoryIndex;
    if (diff > N / 2) diff -= N;
    else if (diff < -N / 2) diff += N;
    goToVirtual(virtualIndex + diff);
  }, [goToVirtual, virtualIndex]);

  // Seamless invisible reset when reaching buffer boundaries
  const handleTransitionEnd = useCallback((e) => {
    if (e.propertyName !== 'transform') return;
    const currentCat = ((virtualIndex % N) + N) % N;
    const normalized = BASE_INDEX + currentCat;
    if (virtualIndex !== normalized) {
      setIsTransitioning(false);
      setVirtualIndex(normalized);
    }
  }, [virtualIndex]);

  // Re-enable CSS transitions after instant position normalization
  useEffect(() => {
    if (!isTransitioning) {
      let rAF2;
      const rAF1 = requestAnimationFrame(() => {
        rAF2 = requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
      return () => {
        cancelAnimationFrame(rAF1);
        if (rAF2) cancelAnimationFrame(rAF2);
      };
    }
  }, [isTransitioning]);

  // Autoplay every 4.5 seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNext();
    }, 4500);

    return () => clearInterval(timer);
  }, [handleNext, isPaused]);

  // Fullscreen background crossfade with dynamic position framing
  useEffect(() => {
    const currentCat = photographyCategories[activeIndex];
    const newImage = currentCat.image;
    const newPos = currentCat.bgPosition || 'center 15%';

    if (activeLayer === 1) {
      if (bg1 !== newImage) {
        setBg2(newImage);
        setBgPos2(newPos);
        setActiveLayer(2);
      }
    } else {
      if (bg2 !== newImage) {
        setBg1(newImage);
        setBgPos1(newPos);
        setActiveLayer(1);
      }
    }
  }, [activeIndex, activeLayer, bg1, bg2]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleNext, handlePrev]);

  const activeCategory = photographyCategories[activeIndex];

  return (
    <div className="hero-container">
      {/* Dual Background Layers for Smooth Fullscreen Crossfade */}
      <div className="hero-bg-wrapper">
        <div 
          className={`hero-bg-layer ${activeLayer === 1 ? 'active' : 'inactive'}`}
          style={{ 
            backgroundImage: `url(${bg1})`,
            backgroundPosition: bgPos1
          }}
        />
        <div 
          className={`hero-bg-layer ${activeLayer === 2 ? 'active' : 'inactive'}`}
          style={{ 
            backgroundImage: `url(${bg2})`,
            backgroundPosition: bgPos2
          }}
        />
      </div>

      {/* Subtle Gradient Overlay */}
      <div className="hero-overlay" />

      {/* Left Column: Location Badge, Large Heading, Description, Glass Stats, CTA */}
      <div key={activeIndex} className="hero-content hero-content-anim">
        <div className="location-badge">
          {activeCategory.badge}
        </div>

        <h1 className="hero-main-title">{activeCategory.shortTitle || activeCategory.title}</h1>
        
        <p className="hero-main-desc">{activeCategory.description}</p>

        {/* Glassmorphic Stats Container */}
        <div className="glass-stats-card">
          <div className="stat-col">
            <span className="stat-label">DURATION</span>
            <span className="stat-value">{activeCategory.duration}</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-col">
            <span className="stat-label">PACKAGE PRICE</span>
            <span className="stat-value stat-price">{activeCategory.price}</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-col">
            <span className="stat-label">RATING</span>
            <span className="stat-value stat-rating">{activeCategory.rating}</span>
          </div>
        </div>

        {/* Golden Action Button */}
        <button 
          className="gold-book-btn" 
          onClick={() => alert(`Booking ${activeCategory.title} session...`)}
        >
          Book Now
        </button>
      </div>

      {/* Right / Bottom-Right Column: Infinite Horizontal Card Carousel */}
      <div 
        className="carousel-outer-wrapper"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <PhotographyCarousel
          categories={photographyCategories}
          virtualIndex={virtualIndex}
          isTransitioning={isTransitioning}
          onTransitionEnd={handleTransitionEnd}
          onCardClick={(vIndex) => goToVirtual(vIndex)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
        <CarouselControls
          activeIndex={activeIndex}
          total={photographyCategories.length}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelect={handleSelect}
        />
      </div>
    </div>
  );
};

export default Hero;
