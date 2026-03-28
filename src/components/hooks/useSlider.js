import { useState, useEffect, useCallback } from 'react';

const useSlider = (slides, interval = 7000, autoPlay = true) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  // Next slide function
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  // Previous slide function
  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  // Go to specific slide
  const goToSlide = useCallback((index) => {
    setCurrentSlide(index);
  }, []);

  // Pause autoplay
  const pauseAutoPlay = useCallback(() => {
    setIsPlaying(false);
  }, []);

  // Resume autoplay
  const resumeAutoPlay = useCallback(() => {
    setIsPlaying(true);
  }, []);

  // Auto-rotate effect
  useEffect(() => {
    if (!autoPlay || !isPlaying) return;
    if (!slides || slides.length <= 1) return;

    const timer = setInterval(() => {
      nextSlide();
    }, interval);

    return () => clearInterval(timer);
  }, [slides, interval, autoPlay, isPlaying, nextSlide]);

  return {
    currentSlide,
    nextSlide,
    prevSlide,
    goToSlide,
    pauseAutoPlay,
    resumeAutoPlay,
    totalSlides: slides.length
  };
};

export default useSlider;