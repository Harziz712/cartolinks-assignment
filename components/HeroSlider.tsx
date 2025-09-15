"use client"
import { useState, useEffect } from 'react';
import { slides } from '../data/data';
import { CarouselCard, DotIndicator, NavButton } from './HeroUi';
import { Pause, Play } from 'phosphor-react';

const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 10000); // Resume auto-play after 10 seconds
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoPlaying(false);
    window.setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  return (
    <div className="w-full mx-auto px-4 py-8 ">
      <div className="relative overflow-hidden rounded-2xl">
        <div 
          className="flex transition-transform duration-700 ease-in-out "
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <CarouselCard
              key={index}
              {...slide}
              index={index}
              isActive={index === currentSlide}
            />
          ))}
        </div>

       

        {/* Slide Counter (Mobile) */}
        <div className="absolute bottom-6 right-6 md:hidden">
          <div className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
            {currentSlide + 1} / {slides.length}
          </div>
        </div>
      </div>

<div className=' relative flex items-center '>

        <button
      onClick={() => setIsAutoPlaying(!isAutoPlaying)}
      className="text-white/60 hover:text-white text-sm transition-colors duration-300 border-1 p-1 border-white rounded-full  "
      aria-label={isAutoPlaying ? 'Pause autoplay' : 'Play autoplay'}
    >
      {isAutoPlaying ? <Pause weight='fill'/> : <Play weight='fill' /> }
    </button>
    
  <div className='absolute left-1/2 transform -translate-x-1/2 flex align-center gap-2 '>
    <DotIndicator 
      total={slides.length}
      current={currentSlide}
      onClick={goToSlide}
    />
  </div>

  <div className="ml-auto flex items-center space-x-2 mr-4">
    <NavButton direction="prev" onClick={prevSlide} />
    <NavButton direction="next" onClick={nextSlide} />
  </div>
</div>
    </div>
  );
};

export default HeroSlider;