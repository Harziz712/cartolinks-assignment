"use client";
import { useState, useEffect } from 'react';
import { slides } from '../libs/data';
import { CarouselCard, DotIndicator, NavButton } from './HeroUi';
import { Pause, Play } from 'phosphor-react';

const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  // Autoplay handler (stops at last, then resets to 0)
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => {
        if (prev === slides.length - 1) {
          return 0; // restart from first
        }
        return prev + 1;
      });
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === slides.length - 1 ? 0 : prev + 1
    );
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="w-full mx-auto px-4 py-8">
      <div className="relative overflow-hidden rounded-2xl">
        {/* Slides wrapper */}
        <div
          className="flex transition-transform duration-700 ease-in-out gap-5"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <CarouselCard
              key={index}
              {...slide}
            />
          ))}
        </div>

        {/* Mobile counter */}
        <div className="absolute bottom-6 right-6 md:hidden">
          <div className="bg-black/50 dark:bg-white/20 backdrop-blur-sm text-white dark:text-gray-100 px-3 py-1 rounded-full text-sm">
            {currentSlide + 1} / {slides.length}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="relative flex items-center mt-3">
        {/* Play / Pause */}
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="bg-gray-200 dark:bg-white/10 backdrop-blur-sm hover:bg-gray-300 dark:hover:bg-white/20 text-gray-800 dark:text-white text-sm transition-colors duration-300 border p-1 rounded-full"
          aria-label={isAutoPlaying ? 'Pause autoplay' : 'Play autoplay'}
        >
          {isAutoPlaying ? <Pause weight="fill" /> : <Play weight="fill" />}
        </button>

        {/* Dots */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-2">
          <DotIndicator
            total={slides.length}
            current={currentSlide}
            onClick={goToSlide}
          />
        </div>

        {/* Navigation */}
        <div className="ml-auto flex items-center space-x-2 mr-4">
          <NavButton direction="prev" onClick={prevSlide} />
          <NavButton direction="next" onClick={nextSlide} />
        </div>
      </div>
    </div>
  );
};

export default HeroSlider;
