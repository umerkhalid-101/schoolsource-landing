/* global React, Reveal */

// ------------- Why Schoolsource -------------
const WhyIconFlag = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 3v17" />
    <path d="M5 4h11l-2 3 2 3H5" />
  </svg>
);
const WhyIconClock = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M11 6.5V11l3 2" />
  </svg>
);
const WhyIconUser = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="8" r="3.5" />
    <path d="M4 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
  </svg>
);
const WhyIconTag = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 3H4v7l9 9 7-7-9-9Z" />
    <circle cx="7" cy="7" r="1.2" fill="currentColor" />
  </svg>
);

const WHY = [
  { Icon: WhyIconFlag, title: 'UAE-based team', desc: 'Local sourcing, local accountability, local delivery.' },
  { Icon: WhyIconClock, title: 'Same-day quote turnaround', desc: 'Request by noon. Quote in your inbox before 5 PM.' },
  { Icon: WhyIconUser, title: 'Dedicated account manager', desc: 'One contact for every order, every term.' },
  { Icon: WhyIconTag, title: 'Transparent pricing', desc: 'Locked-in rates with no surprise invoices.' },
];

function WhySchoolsource() {
  return (
    <section className="section" style={{paddingBottom: 100}}>
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="label">
                <span className="num">02</span>
                <span className="sep">/</span>
                <span className="txt">Why Schoolsource</span>
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="headline" style={{marginTop: 20, maxWidth: '22ch'}}>
                Four things schools tell us set us apart.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <p className="lede">
              Reliability, not pitch-decks. Five years of on-time terms and transparent invoices
              are why procurement teams stay with us.
            </p>
          </Reveal>
        </div>

        <div className="why-grid">
          {WHY.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 70} className="why-card">
              <div className="why-icon"><Icon /></div>
              <div>
                <div className="why-title">{title}</div>
                <div className="why-desc" style={{marginTop: 6}}>{desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------------- Compliance band -------------
const CompShield = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 4 7 8v9c0 7 5 12 11 15 6-3 11-8 11-15V8l-11-4Z" />
    <path d="m13 18 3.5 3.5L24 14" />
  </svg>
);
const CompISO = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="18" r="13" />
    <path d="M11 18h14M18 11v14" />
    <circle cx="18" cy="18" r="6" />
  </svg>
);
const CompPhone = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <rect x="11" y="5" width="14" height="26" rx="2.5" />
    <path d="M16 27h4" />
    <path d="m8 8 20 20" stroke="currentColor" opacity="0.55" />
  </svg>
);
const CompFabric = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 9c2 0 2 2 4 2s2-2 4-2 2 2 4 2 2-2 4-2 2 2 4 2v18c-2 0-2-2-4-2s-2 2-4 2-2-2-4-2-2 2-4 2-2-2-4-2V9Z" />
  </svg>
);
const CompFurn = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 14V8h20v6" />
    <path d="M6 14h24v10" />
    <path d="M10 24v6M26 24v6" />
  </svg>
);

const COMPLIANCE = [
  { Icon: CompShield, label: 'UAE Ministry of Education', sub: 'Approved supplier standards' },
  { Icon: CompISO, label: 'ISO 9001', sub: 'Quality management certified' },
  { Icon: CompPhone, label: 'Phone-Ban Compliance', sub: 'Meets UAE classroom device policy' },
  { Icon: CompFabric, label: 'Uniform Safety Standards', sub: 'OEKO-TEX certified fabrics' },
  { Icon: CompFurn, label: 'Furniture Safety', sub: 'BS EN school furniture standards' },
];

function Compliance() {
  return (
    <section className="compliance-section">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="label">
                <span className="num">04</span>
                <span className="sep">/</span>
                <span className="txt">Compliance & Standards</span>
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="headline" style={{marginTop: 20, fontSize: 'clamp(32px, 4vw, 52px)', maxWidth: '22ch'}}>
                Built to meet every UAE school standard.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <p className="lede" style={{maxWidth: '50ch'}}>
              Every product we supply is certified, compliant, and inspection-ready, so your
              procurement clears board review the first time.
            </p>
          </Reveal>
        </div>

        <div className="compliance-grid">
          {COMPLIANCE.map(({ Icon, label, sub }, i) => (
            <Reveal key={label} delay={i * 60} className="compliance-card">
              <div className="compliance-emblem"><Icon /></div>
              <div className="compliance-label">{label}</div>
              <div className="compliance-sub">{sub}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { WhySchoolsource, Compliance });
