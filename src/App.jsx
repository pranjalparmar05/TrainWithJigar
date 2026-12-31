import { useState } from 'react';
import BookingSection from './components/BookingSection';
import HeroSlider from './components/HeroSlider';
import {
  ArrowRightIcon,
  CheckIcon,
  DumbbellIcon,
  FlameIcon,
  InstagramIcon,
  TargetIcon,
  YouTubeIcon,
} from './components/Icons';
import MacroCalculator from './components/MacroCalculator';
import Navbar from './components/Navbar';
import {
  PHILOSOPHY_PILLARS,
  PROGRAMS,
  TRAINER_PROFILE,
  TRANSFORMATIONS,
  TROPHIES,
} from './data/portfolioData';
import { useScrollReveal } from './hooks/useScrollReveal';

const PROGRAM_CATEGORIES = ['All', '1-on-1 Coaching', 'Online Hybrid', 'Athletic Prep'];
const CURRENT_YEAR = new Date().getFullYear();

const PILLAR_ICONS = {
  biomechanics: <TargetIcon size={20} />,
  nutrition: <FlameIcon size={20} />,
  progression: <DumbbellIcon size={20} />,
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProgram, setSelectedProgram] = useState(PROGRAMS[0].title);
  const [aboutRef, aboutInView] = useScrollReveal();
  const [programsRef, programsInView] = useScrollReveal();
  const [resultsRef, resultsInView] = useScrollReveal();

  const filteredPrograms =
    activeCategory === 'All'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.category === activeCategory);

  const handleSelectProgram = (programTitle) => {
    setSelectedProgram(programTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
            <p className="section-subtitle reveal-item reveal-stagger-2">
              I&apos;m <strong>Rao Jigar</strong> (<strong>{TRAINER_PROFILE.handle}</strong>)—with{' '}
              <strong>{TRAINER_PROFILE.experienceYears}+ years</strong> of hands-on coaching, I
              combine competitive Classic Physique conditioning with powerlifting strength so you
              build a lean, pain-free physique without crash diets.
            </p>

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

            <div className="clean-pillars-row reveal-item reveal-stagger-4">
              {PHILOSOPHY_PILLARS.map((pillar) => (
                <div key={pillar.id} className="clean-pillar-item">
                  <span className="clean-pillar-icon">{PILLAR_ICONS[pillar.id]}</span>
                  <span>{pillar.title}</span>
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
            <p className="section-subtitle">
              Train face-to-face in Bhavnagar or follow a structured online program anywhere in the world.
            </p>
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
                    Select Plan <ArrowRightIcon size={16} />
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
            <p className="section-subtitle">
              Strength numbers, waistlines, and energy levels—tracked week by week.
            </p>
          </div>

          <div className="results-grid">
            {TRANSFORMATIONS.map((item, idx) => (
              <article
                key={item.id}
                className={`result-card reveal-item reveal-stagger-${Math.min(idx + 1, 4)}`}
              >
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
              <p className="footer-brand-sub">
                Gujrat Keshari COC 2026 • Classic Physique &amp; Strength Coaching · Bhavnagar, Gujarat
              </p>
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
            <div className="footer-tag">#TrainWithJigar</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
