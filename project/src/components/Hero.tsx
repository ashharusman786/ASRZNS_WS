import { BookOpen, Users, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const heroImages = [
  '/hero/hero-1.jpg',
  '/hero/hero-2.jpg',
  '/hero/hero-3.jpg',
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev === 0 ? heroImages.length - 1 : prev - 1));
  };

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  // Reset transition flag after animation
  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => setIsTransitioning(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isTransitioning]);

  return (
    <section id="home" className="relative pt-20">
      {/* Hero Carousel */}
      <div className="relative h-[80vh] min-h-[500px] w-full overflow-hidden">
        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/50"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white backdrop-blur-sm transition-all hover:bg-black/50"
          aria-label="Next slide"
        >
          <ChevronRight className="h-8 w-8" />
        </button>

        {/* Slides */}
        <div className="relative h-full w-full">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={image}
                alt={`School Hero ${index + 1}`}
                className={`h-full w-full object-cover transition-transform duration-500 ${
                  isTransitioning ? 'scale-105' : 'scale-100'
                }`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="text-center text-white px-4 max-w-4xl">
                  <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">
                    Ayesha Siddiqua Rz <span className="text-emerald-300">Niswan School</span>
                  </h1>
                  <p className="text-xl md:text-2xl mb-4 font-medium drop-shadow">
                    Nurturing Excellence, Building Character
                  </p>
                  <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto drop-shadow">
                    A premier educational institution dedicated to empowering young women through quality education,
                    strong values, and holistic development.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="#admissions"
                      className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Apply Now
                    </a>
                    <a
                      href="#about"
                      className="bg-white/90 hover:bg-white text-emerald-800 px-8 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Indicators */}
        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsTransitioning(true);
                setCurrentSlide(index);
              }}
              className={`h-3 w-3 rounded-full transition-all ${
                index === currentSlide ? 'w-8 bg-white' : 'bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Info Cards */}
      <div className="bg-gradient-to-b from-emerald-50 to-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 -mt-16 relative z-20">
            <div className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className="flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4 mx-auto">
                <BookOpen className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Quality Education</h3>
              <p className="text-gray-600 text-center">
                Comprehensive curriculum designed to foster academic excellence and critical thinking
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className="flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4 mx-auto">
                <Users className="h-8 w-8 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Expert Faculty</h3>
              <p className="text-gray-600 text-center">
                Dedicated and experienced teachers committed to each student's success
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
              <div className="flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4 mx-auto">
                <Award className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">Outstanding Results</h3>
              <p className="text-gray-600 text-center">
                Proven track record of academic achievements and student success stories
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
