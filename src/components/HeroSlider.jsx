import { useEffect, useState } from 'react';
import { HERO_SLIDES } from '../data/portfolioData';
import { ArrowRightIcon } from './Icons';

const SLIDE_INTERVAL_MS = 3000;

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="hero hero-slider"
      aria-label="Jigar Championship Highlights Slider"
    >
      <div className="container">
        <div className="hero-grid" key={slide.id}>
          <div className="hero-slide-content">
            <div className="hero-badge anim-slide-up anim-delay-1">
              <span className="pulse-dot" />
              {slide.badge}
            </div>

            <h1 className="hero-title">
              <span className="hero-title-line anim-slide-up anim-delay-2">
                {slide.headlineLine1}
              </span>
              <span className="hero-title-line anim-slide-up anim-delay-3">
                <span>{slide.headlineHighlight}</span> {slide.year}
              </span>
            </h1>

            <p className="hero-description anim-slide-up anim-delay-4">
              {slide.description}
            </p>

            <div className="hero-cta-group anim-slide-up anim-delay-5">
              <a href="#contact" className="btn btn-primary">
                Book Free Consultation <ArrowRightIcon />
              </a>
              <a href="#programs" className="btn btn-secondary">
                Explore Programs
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <div className="stat-value">
                  8<span>+</span>
                </div>
                <div className="stat-label">Years Pro Coaching</div>
              </div>
              <div>
                <div className="stat-value">
                  400<span>+</span>
                </div>
                <div className="stat-label">Client Transformations</div>
              </div>
              <div>
                <div className="stat-value">
                  3<span>x</span>
                </div>
                <div className="stat-label">Major Title Trophies</div>
              </div>
            </div>
          </div>

          <div className="hero-media anim-image-reveal">
            <div className="hero-image-frame">
              <img src={slide.image} alt={slide.imageAlt} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
