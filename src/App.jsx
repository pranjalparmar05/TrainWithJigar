import { useState } from 'react';
import BookingSection from './components/BookingSection';
import HeroSlider from './components/HeroSlider';
import {
  ArrowRightIcon,
  CheckIcon,
  InstagramIcon,
  YouTubeIcon,
} from './components/Icons';
import InquiryPage from './components/InquiryPage';
import MacroCalculator from './components/MacroCalculator';
import Navbar from './components/Navbar';
import {
  PROGRAMS,
  TRAINER_PROFILE,
  TRANSFORMATIONS,
  TROPHIES,
} from './data/portfolioData';
import { useScrollReveal } from './hooks/useScrollReveal';

const PROGRAM_CATEGORIES = ['All', '1-on-1 Coaching', 'Online Hybrid', 'Athletic Prep'];
const CURRENT_YEAR = new Date().getFullYear();

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState(PROGRAMS[0].title);
  const [inquiryPlan, setInquiryPlan] = useState(null);
  const [aboutRef, aboutInView] = useScrollReveal();
  const [programsRef, programsInView] = useScrollReveal();
  const [resultsRef, resultsInView] = useScrollReveal();

  const filteredPrograms =
    activeCategory === 'All'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === activeCategory);

  const handleSelectProgram = (programTitle) => {
    setSelectedProgram(programTitle);
    setInquiryPlan(programTitle);
  };

  if (inquiryPlan) {
    return (
      <InquiryPage
        key={inquiryPlan}
        initialPlan={inquiryPlan}
        onClose={() => setInquiryPlan(null)}
      />
    );
  }

  return (
    <div id="top">
      <Navbar />

      {/* 3-Page Animated Hero Slider */}
      <HeroSlider />

      {/* About / Method Section — Clean Editorial Layout */}
      <section
        id="about"
        ref={aboutRef}
        className={`section about-section reveal-section ${aboutInView ? 'in-view' : ''}`}
      >
        <div className="container about-grid">
          <div className="about-media-clean reveal-left">
            <img
              src={TRAINER_PROFILE.aboutImage}
              alt="Jigar posing — Classic Physique Champion"
            />
          </div>

          <div className="about-content-clean">
            <div className="section-eyebrow reveal-item reveal-stagger-1">About Jigar</div>
            <h2 className="section-title reveal-item reveal-stagger-1">
              Stage-Tested Physique. World-Record Strength.
            </h2>

            <div className="clean-honors-list">
              {TROPHIES.map((trophy, idx) => (
                <div
                  key={trophy.title}
                  className={`clean-honor-row reveal-item reveal-stagger-${Math.min(idx + 1, 4)}`}
                >
                  <span className="clean-honor-year">{trophy.year}</span>
                  <span className="clean-honor-title">{trophy.title}</span>
                  <span className="clean-honor-sub">{trophy.subtitle}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section
        id="programs"
        ref={programsRef}
        className={`section programs-section reveal-section ${programsInView ? 'in-view' : ''}`}
      >
        <div className="container">
          <div className="section-header reveal-item reveal-stagger-1">
            <div className="section-eyebrow">Training Tracks</div>
            <h2 className="section-title">Coaching Built Around Your Goal</h2>
          </div>

          <div className="filter-tabs reveal-item reveal-stagger-2" role="tablist" aria-label="Filter training programs">
            {PROGRAM_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-tab ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="programs-grid">
            {filteredPrograms.map((program, idx) => (
              <article
                key={program.id}
                className={`program-card reveal-item reveal-stagger-${Math.min(idx + 1, 4)} ${program.featured ? 'featured' : ''}`}
              >
                <div>
                  <div className="program-top">
                    <span className="program-category">{program.category}</span>
                    {program.featured && <span className="program-badge">MOST POPULAR</span>}
                  </div>
                  <h3 className="program-title">{program.title}</h3>
                  <p className="program-desc">{program.description}</p>

                  <div className="program-meta">
                    <span>Duration: {program.duration}</span>
                    <span>•</span>
                    <span>{program.frequency}</span>
                  </div>

                  <ul className="program-features">
                    {program.features.map((feat) => (
                      <li key={feat}>
                        <CheckIcon />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="program-footer">
                  <div className="program-price">
                    {program.price} <span>{program.unit}</span>
                  </div>
                  <button
                    type="button"
                    className={`btn ${program.featured ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => handleSelectProgram(program.title)}
                  >
                    Inquiry Now <ArrowRightIcon size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Results / Transformations Section */}
      <section
        id="results"
        ref={resultsRef}
        className={`section reveal-section ${resultsInView ? 'in-view' : ''}`}
      >
        <div className="container">
          <div className="section-header reveal-item reveal-stagger-1">
            <div className="section-eyebrow">Proven Outcomes</div>
            <h2 className="section-title">Real Clients. Measurable Results.</h2>
          </div>

          <div className="results-marquee reveal-item reveal-stagger-2">
            <div className="results-marquee-track">
              {[...TRANSFORMATIONS, ...TRANSFORMATIONS].map((item, idx) => (
                <article key={`${item.id}-${idx}`} className="result-card">
                  <div className="result-metrics">
                    <div>
                      <div className="metric-val">{item.metric1Val}</div>
                      <div className="metric-lbl">{item.metric1Lbl}</div>
                    </div>
                    <div>
                      <div className="metric-val">{item.metric2Val}</div>
                      <div className="metric-lbl">{item.metric2Lbl}</div>
                    </div>
                  </div>

                  <p className="result-quote">&ldquo;{item.quote}&rdquo;</p>

                  <div className="result-client">
                    <div>
                      <div className="client-name">{item.client}</div>
                      <div className="client-program">{item.program}</div>
                    </div>
                    <div className="client-stars" aria-label="5 out of 5 stars">
                      ★★★★★
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Macro Calculator */}
      <MacroCalculator />

      {/* Booking & Studio Contact */}
      <BookingSection key={selectedProgram} selectedProgram={selectedProgram} />

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-brand-name">TRAIN WITH JIGAR</div>
            </div>

            <nav className="footer-links" aria-label="Footer navigation">
              <a href="#about">About</a>
              <a href="#programs">Programs</a>
              <a href="#results">Results</a>
              <a href="#calculator">Macro Calc</a>
              <a href="#contact">Contact</a>
            </nav>

            <div className="footer-socials">
              <a
                href={TRAINER_PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Follow Jigar on Instagram"
                title="Instagram @jigar_fitness_03"
              >
                <InstagramIcon size={18} />
                <span>@jigar_fitness_03</span>
              </a>
              <a
                href={TRAINER_PROFILE.youtube}
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="Jigar YouTube Channel"
                title="YouTube @jp_Barot_fitness"
              >
                <YouTubeIcon size={18} />
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copy">
              © {CURRENT_YEAR} <strong>TRAIN WITH JIGAR</strong>. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
