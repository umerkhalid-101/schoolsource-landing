/* global React, Reveal, ArrowRight, LinkedInIcon, InstagramIcon, scrollTo */

// ------------- Testimonials -------------
const TESTIMONIALS = [
  {
    quote: 'We used to juggle nine vendors for a single term. Schoolsource consolidated everything — uniforms, stationery, furniture — into one predictable monthly relationship. Our admin team got their Fridays back.',
    name: 'Aisha Al Mansouri',
    role: 'Head of Operations',
    school: 'GEMS Wellington Academy',
    initials: 'AM',
  },
  {
    quote: 'Their phone pouch rollout for the UAE compliance mandate was seamless. 800 units, fitted and labeled, delivered in nine days.',
    name: 'James Thornton',
    role: 'Principal',
    school: 'Fortes International School',
    initials: 'JT',
  },
  {
    quote: 'Pricing is transparent, delivery is reliable, and their team actually picks up the phone. That\u2019s rare in this market.',
    name: 'Dr. Priya Raghavan',
    role: 'Director of Procurement',
    school: 'Dubai British School',
    initials: 'PR',
  },
];

function Testimonials() {
  return (
    <section className="section" style={{paddingBottom: 96}}>
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="label">
                <span className="num">05</span>
                <span className="sep">/</span>
                <span className="txt">What School Leaders Say</span>
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="headline" style={{marginTop: 20}}>
                Built on five years<br/>of school partnerships.
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="testimonial-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100} className="testimonial">
              <div className="qmark">&ldquo;</div>
              <div className="quote">{t.quote}</div>
              <div className="person">
                <div className="avatar">{t.initials}</div>
                <div className="who">
                  <div className="name">{t.name}</div>
                  <div className="role">{t.role} · {t.school}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------------- Partners marquee -------------
const PARTNERS = ['GEMS', 'Fortes', 'Dubai British', 'Repton', "Kings\u2019", 'Brighton College'];

function Partners() {
  return (
    <section className="marquee-section" id="partners">
      <div className="marquee-label">Trusted by the UAE's leading school groups</div>
      <div className="marquee">
        <div className="marquee-track">
          {[...PARTNERS, ...PARTNERS].map((p, i) => (
            <span key={i} className="partner-logo">{p}</span>
          ))}
        </div>
        <div className="marquee-track" aria-hidden="true">
          {[...PARTNERS, ...PARTNERS].map((p, i) => (
            <span key={'b'+i} className="partner-logo">{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------------- Final CTA -------------
function FinalCTA({ onOpenQuote }) {
  return (
    <section className="section dark final-cta" id="contact">
      <div className="container">
        <Reveal>
          <span className="label" style={{justifyContent:'center'}}>
            <span className="num">06</span>
            <span className="sep">/</span>
            <span className="txt">Get Started</span>
          </span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="headline" style={{textAlign:'center', margin:'24px auto 20px', maxWidth:'18ch', fontSize:'clamp(44px, 6vw, 88px)'}}>
            Ready to simplify your school's procurement?
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="sub" style={{fontSize:18, textAlign:'center', color:'rgba(248,246,241,0.7)', maxWidth:'52ch', margin:'0 auto'}}>
            Get a custom quote within 24 hours. UAE-wide delivery. No obligation.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="ctas">
            <button className="btn btn-primary btn-lg" onClick={onOpenQuote}>
              Request a Quote <ArrowRight />
            </button>
            <button className="btn btn-ghost btn-lg">
              Book a 15-min Call
            </button>
          </div>
        </Reveal>
        <Reveal delay={320}>
          <div className="contact-line">
            <span>Call <a href="tel:+97141234567">+971 4 123 4567</a></span>
            <span>·</span>
            <span>Email <a href="mailto:hello@schoolsource.ae">hello@schoolsource.ae</a></span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ------------- Footer -------------
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <span className="logo-mark" />
              Schoolsource
            </div>
            <div className="tagline">UAE's trusted school supply partner. Uniforms, stationery, furniture, and end-to-end B2B sourcing.</div>
            <div className="contact">
              <a href="tel:+97141234567">+971 4 123 4567</a>
              <a href="mailto:hello@schoolsource.ae">hello@schoolsource.ae</a>
              <span>Dubai Design District, Building 7</span>
            </div>
            <div className="socials">
              <a className="social-btn" href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
              <a className="social-btn" href="#" aria-label="Instagram"><InstagramIcon /></a>
            </div>
          </div>
          <div>
            <h5>Services</h5>
            <ul>
              <li><a href="#">Uniforms</a></li>
              <li><a href="#">Stationery</a></li>
              <li><a href="#">Phone Pouches</a></li>
              <li><a href="#">Furniture & Sports</a></li>
              <li><a href="#">Event Merchandise</a></li>
              <li><a href="#">B2B Sourcing</a></li>
            </ul>
          </div>
          <div>
            <h5>Company</h5>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Partners</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>
          <div>
            <h5>Hours</h5>
            <ul>
              <li>Sun – Thu</li>
              <li style={{color:'var(--ivory)'}}>9:00 – 18:00 GST</li>
              <li style={{marginTop: 8}}>Friday – Saturday</li>
              <li style={{color:'rgba(248,246,241,0.4)'}}>Closed</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 Schoolsource FZ-LLC. All rights reserved.</div>
          <div className="legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Testimonials, Partners, FinalCTA, Footer });
