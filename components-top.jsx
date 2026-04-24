/* global React */
const { useState, useEffect, useRef } = React;

// Smooth-anchor helper
const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// ------------- Reveal on scroll -------------
function Reveal({ children, delay = 0, as: Tag = 'div', className = '', ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setInView(true), delay);
            io.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

// ------------- Icons -------------
const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" className="arrow">
    <path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const Check = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="m5 10 3.5 3.5L15 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const X = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
    <path d="m4 4 8 8m0-8-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
const AlertIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
    <path d="M6 3.5v3M6 8.2v.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
  </svg>
);
const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
    <path d="M3 5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm-1.2 1.5h2.4V14H1.8V6.5Zm3.9 0h2.3v1.02c.33-.56 1.15-1.19 2.36-1.19 2.53 0 3 1.66 3 3.83V14h-2.4v-3.33c0-.8-.01-1.83-1.11-1.83-1.11 0-1.28.87-1.28 1.77V14H5.7V6.5Z"/>
  </svg>
);
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
    <rect x="2" y="2" width="12" height="12" rx="3.5"/>
    <circle cx="8" cy="8" r="2.6"/>
    <circle cx="11.6" cy="4.4" r="0.6" fill="currentColor"/>
  </svg>
);

// ------------- Nav -------------
function Nav({ onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="nav-wrap">
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a className="logo" href="#top">
          <span className="logo-mark" />
          Schoolsource
        </a>
        <ul>
          <li><a href="#services" onClick={(e)=>{e.preventDefault();scrollTo('services');}}>Services</a></li>
          <li><a href="#partners" onClick={(e)=>{e.preventDefault();scrollTo('partners');}}>Partners</a></li>
          <li><a href="#about" onClick={(e)=>{e.preventDefault();scrollTo('about');}}>About</a></li>
          <li><a href="#contact" onClick={(e)=>{e.preventDefault();scrollTo('contact');}}>Contact</a></li>
        </ul>
        <button className="btn btn-primary cta" onClick={onOpenQuote}>
          Request a Quote
        </button>
      </nav>
    </div>
  );
}

// ------------- Hero -------------
const TRUST = ['GEMS', 'Fortes', 'Dubai British', 'Repton', "Kings'"];

const HERO_VIDEOS = [
  'https://assets.mixkit.co/videos/4787/4787-720.mp4',
  'https://assets.mixkit.co/videos/4794/4794-720.mp4',
];
const HERO_POSTER = 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=2000&q=80';

function HeroVideo() {
  return (
    <video
      className="hero-video"
      autoPlay muted loop playsInline
      poster={HERO_POSTER}
      preload="auto"
    >
      {HERO_VIDEOS.map((src) => (
        <source key={src} src={src} type="video/mp4" />
      ))}
    </video>
  );
}

function Hero({ variant, onOpenQuote }) {
  if (variant === 'split') return <HeroSplit onOpenQuote={onOpenQuote} />;
  if (variant === 'fullbleed') return <HeroFullBleed onOpenQuote={onOpenQuote} />;
  if (variant === 'video') return <HeroVideoBelow onOpenQuote={onOpenQuote} />;
  return <HeroCinematic onOpenQuote={onOpenQuote} />;
}

// Default: cinematic hero — big video showcase with floating badge cards
function HeroCinematic({ onOpenQuote }) {
  return (
    <section className="hero hero-cinematic" id="top">
      <div className="hero-bg" />
      <div className="hero-grid" />

      <div className="container hero-inner">
        <Reveal>
          <span className="label hero-eyebrow">
            <span className="dot" />
            <span className="txt">UAE School Supply Partner</span>
            <span className="eyebrow-sep" />
            <span className="txt" style={{color:'var(--muted)', fontWeight:400}}>Since 2020</span>
          </span>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="display hero-title">
            One supplier. Every<br/>
            school essential.<br/>
            <span className="hero-accent">
              Zero procurement headaches.
              <svg className="underline" viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 14 Q 150 2, 300 10 T 598 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>
        </Reveal>

        <div className="hero-meta">
          <Reveal delay={180}>
            <p className="hero-sub">
              Trusted by 40+ UAE private schools for uniforms, stationery, furniture, and end-to-end sourcing.
              One relationship. One invoice. One contact.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="hero-ctas">
              <button className="btn btn-primary btn-lg" onClick={onOpenQuote}>
                Request a Quote <ArrowRight />
              </button>
              <button className="btn btn-ghost btn-lg" onClick={()=>scrollTo('services')}>
                See What We Supply
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={340}>
          <div className="hero-showcase">
            <div className="hero-showcase-media">
              <HeroVideo />
              <div className="hero-showcase-grade" />
              <div className="scanline" />
              <div className="corner tl" />
              <div className="corner tr" />
              <div className="corner bl" />
              <div className="corner br" />

              <div className="hero-chip chip-live">
                <span className="live" /> Live · 40+ UAE schools supplied
              </div>

              <div className="hero-chip chip-stat chip-tl">
                <div className="chip-num">100K<span>+</span></div>
                <div className="chip-label">students equipped annually</div>
              </div>

              <div className="hero-chip chip-stat chip-br">
                <div className="chip-num">98<span>%</span></div>
                <div className="chip-label">on-time delivery rate</div>
              </div>

              <div className="hero-chip chip-tag chip-bl">
                <span className="tag-dot" />
                DUBAI · ABU DHABI · SHARJAH
              </div>
            </div>

            <div className="hero-ticker">
              <div className="ticker-track">
                {['Uniforms', 'Stationery', 'Phone Pouches', 'Furniture', 'Sports Equipment', 'Event Merchandise', 'B2B Sourcing', 'ID Cards', 'Embroidery', 'Lab Equipment'].concat(['Uniforms', 'Stationery', 'Phone Pouches', 'Furniture', 'Sports Equipment', 'Event Merchandise', 'B2B Sourcing', 'ID Cards', 'Embroidery', 'Lab Equipment']).map((w, i) => (
                  <span key={i} className="ticker-item">
                    <span className="ticker-bullet" />
                    {w}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={440}>
          <div className="trust-row">
            <span className="trust-label">Trusted by</span>
            <div className="trust-logos">
              {TRUST.map((n) => (
                <span key={n} className="trust-logo">{n}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Split variant
function HeroSplit({ onOpenQuote }) {
  return (
    <section className="hero variant-split" id="top">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="container hero-inner">
        <div className="hero-lede">
          <div>
            <Reveal>
              <span className="label"><span className="dot" /><span className="txt">UAE School Supply Partner</span></span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display">
                One supplier.<br/>Every school essential.<br/>
                <span style={{color:'var(--orange)'}}>Zero procurement headaches.</span>
              </h1>
            </Reveal>
            <Reveal delay={180}>
              <p className="hero-sub" style={{marginTop: 28}}>
                Trusted by 40+ UAE private schools since 2020 for uniforms, stationery, furniture, and end-to-end sourcing.
              </p>
              <div className="hero-ctas">
                <button className="btn btn-primary btn-lg" onClick={onOpenQuote}>Request a Quote <ArrowRight /></button>
                <button className="btn btn-ghost btn-lg" onClick={()=>scrollTo('services')}>See What We Supply</button>
              </div>
            </Reveal>
          </div>
          <Reveal delay={240}>
            <div className="hero-media inline">
              <HeroVideo />
              <div className="overlay-chip"><span className="live" /> Live · 40+ UAE schools supplied</div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={340}>
          <div className="trust-row">
            <span className="trust-label">Trusted by</span>
            <div className="trust-logos">{TRUST.map((n) => <span key={n} className="trust-logo">{n}</span>)}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Full-bleed variant — cinematic video background, text & CTAs overlaid
function HeroFullBleed({ onOpenQuote }) {
  return (
    <section className="hero variant-fullbleed" id="top">
      <div className="hero-media" style={{position:'absolute', inset:0, borderRadius:0, border:'none', zIndex:0}}>
        <HeroVideo />
      </div>
      <div className="hero-fb-grad" />
      <div className="hero-fb-noise" />

      <div className="container hero-inner hero-fb-inner">
        <div className="hero-fb-top">
          <Reveal>
            <span className="label hero-eyebrow">
              <span className="dot" />
              <span className="txt">UAE School Supply Partner</span>
              <span className="eyebrow-sep" />
              <span className="txt" style={{color:'rgba(248,246,241,0.55)', fontWeight:400}}>Since 2020</span>
            </span>
          </Reveal>
          <Reveal delay={120}>
            <div className="hero-fb-live">
              <span className="live" /> Live · 40+ UAE schools supplied
            </div>
          </Reveal>
        </div>

        <div className="hero-fb-body">
          <Reveal delay={80}>
            <h1 className="display hero-fb-title">
              One supplier. Every<br/>
              school essential.<br/>
              <span className="hero-accent">
                Zero procurement headaches.
                <svg className="underline" viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 14 Q 150 2, 300 10 T 598 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>
          </Reveal>

          <div className="hero-fb-meta">
            <Reveal delay={200}>
              <p className="hero-sub hero-fb-sub">
                Trusted by 40+ UAE private schools since 2020 for uniforms, stationery, furniture,
                and end-to-end sourcing. One relationship. One invoice. One contact.
              </p>
            </Reveal>
            <Reveal delay={280}>
              <div className="hero-ctas">
                <button className="btn btn-primary btn-lg" onClick={onOpenQuote}>
                  Request a Quote <ArrowRight />
                </button>
                <button className="btn btn-ghost btn-lg" onClick={()=>scrollTo('services')}>
                  See What We Supply
                </button>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={380}>
          <div className="hero-fb-bottom">
            <div className="trust-row hero-fb-trust">
              <span className="trust-label">Trusted by</span>
              <div className="trust-logos">{TRUST.map((n) => <span key={n} className="trust-logo">{n}</span>)}</div>
            </div>
            <div className="hero-fb-scroll">
              <span>Scroll</span>
              <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
                <rect x="0.75" y="0.75" width="12.5" height="20.5" rx="6.25" stroke="currentColor" strokeWidth="1"/>
                <circle cx="7" cy="6" r="1.5" fill="currentColor">
                  <animate attributeName="cy" values="6;14;6" dur="2s" repeatCount="indefinite" />
                </circle>
              </svg>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HeroVideoBelow({ onOpenQuote }) {
  return (
    <section className="hero variant-video" id="top">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="container hero-inner">
        <div className="hero-lede">
          <div>
            <Reveal>
              <span className="label"><span className="dot" /><span className="txt">UAE School Supply Partner</span></span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display">
                One supplier.<br/>Every school essential.<br/>
                <span style={{color:'var(--orange)'}}>Zero procurement headaches.</span>
              </h1>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <div>
              <p className="hero-sub">
                Trusted by 40+ UAE private schools since 2020 for uniforms, stationery, furniture, and end-to-end sourcing.
              </p>
              <div className="hero-ctas">
                <button className="btn btn-primary btn-lg" onClick={onOpenQuote}>Request a Quote <ArrowRight /></button>
                <button className="btn btn-ghost btn-lg" onClick={()=>scrollTo('services')}>See What We Supply</button>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={240}>
          <div className="hero-under-media">
            <div className="hero-media">
              <HeroVideo />
              <div className="overlay-chip"><span className="live" /> Live · 40+ UAE schools supplied</div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={340}>
          <div className="trust-row">
            <span className="trust-label">Trusted by</span>
            <div className="trust-logos">{TRUST.map((n) => <span key={n} className="trust-logo">{n}</span>)}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

Object.assign(window, { Nav, Hero, Reveal, ArrowRight, Check, X, AlertIcon, LinkedInIcon, InstagramIcon, scrollTo });
