/* global React, Reveal, ArrowRight */
const { useRef: useRef2 } = React;

// ------------- Problem -------------
function Problem() {
  const items = [
    { n: '01', h: 'Chasing 12+ vendors every term', s: 'Uniforms, stationery, furniture, compliance gear — each with its own contact, PO, and delivery schedule.' },
    { n: '02', h: 'Inconsistent pricing, no accountability', s: 'Quotes change. Terms shift. Responsibility gets passed around when something arrives late or wrong.' },
    { n: '03', h: 'Admin burden stealing focus from education', s: 'Procurement eats weeks of faculty and operations time that should be spent running the school.' },
  ];
  return (
    <section className="section dark" id="about">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="label">
                <span className="num">01</span>
                <span className="sep">/</span>
                <span className="txt">The Problem</span>
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="headline" style={{marginTop: 20, maxWidth: '22ch'}}>
                School procurement shouldn't take 200 hours a year.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <p className="lede">
              Most UAE private schools juggle a dozen suppliers per term. It's expensive,
              slow, and unpredictable. It shouldn't be.
            </p>
          </Reveal>
        </div>

        <div className="problem-grid">
          {items.map((it, i) => (
            <Reveal key={it.n} delay={i * 90} className="problem-item">
              <div className="problem-num">{it.n}</div>
              <div className="problem-text">{it.h}</div>
              <div className="problem-sub">{it.s}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------------- Services (bento) -------------
const SERVICES = [
  {
    name: 'Custom School Uniforms',
    benefit: 'Fitted, embroidered, and delivered on time every term.',
    img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=80',
    size: 'featured-lg',
    tag: 'Most requested',
    nameClass: 'name-lg',
  },
  {
    name: 'Phone Pouch Systems',
    benefit: 'UAE phone-ban compliant. Signal-blocking pouches, fitted and labeled.',
    img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1400&q=80',
    size: 'featured-md',
    tag: 'Compliance',
    hot: true,
  },
  {
    name: 'Stationery & Office Supply',
    benefit: 'Folders, ID cards, registers, and desk essentials, restocked on schedule.',
    img: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=1200&q=80',
    size: 'regular',
  },
  {
    name: 'School Furniture & Sports',
    benefit: 'Classrooms, labs, gyms, and admin spaces, fully outfitted.',
    img: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80',
    size: 'regular',
  },
  {
    name: 'Branded Event Merchandise',
    benefit: 'Tote bags, bottles, and lanyards for school events and open days.',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=80',
    size: 'regular',
  },
  {
    name: 'Dedicated B2B Sourcing',
    benefit: 'Anything else your school needs. One PO, one invoice, one contact.',
    img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    size: 'regular',
  },
];

function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="label">
                <span className="num">03</span>
                <span className="sep">/</span>
                <span className="txt">What We Supply</span>
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="headline" style={{marginTop: 20}}>
                Everything your school needs.<br/>
                <span style={{color:'var(--muted)'}}>One relationship.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={180}>
            <p className="lede">
              Six categories, one vendor. We consolidate your entire term-by-term
              procurement under a single accountable relationship.
            </p>
          </Reveal>
        </div>

        <div className="services-bento">
          {SERVICES.map((s, i) => (
            <Reveal key={s.name} delay={i * 70} className={`service-card ${s.size}`}>
              <div className="media">
                <img src={s.img} alt="" loading="lazy" />
              </div>
              {s.tag && <span className={`tag ${s.hot ? 'hot' : ''}`}>{s.tag}</span>}
              <div className="body">
                <div className={`name ${s.nameClass || ''}`}>{s.name}</div>
                <div className="benefit">{s.benefit}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ------------- Stats -------------
const STATS = [
  { num: '40', unit: '+', label: 'UAE schools served across Dubai, Abu Dhabi, and Sharjah' },
  { num: '5', unit: 'yrs', label: 'As a trusted school supply partner since 2020' },
  { num: '100K', unit: '+', label: 'Students equipped annually with uniforms and essentials' },
  { num: '98', unit: '%', label: 'On-time delivery rate across all categories' },
];

function Stats() {
  return (
    <section className="section dark stats-band">
      <div className="container">
        <div className="section-head">
          <div>
            <Reveal>
              <span className="label">
                <span className="num">—</span>
                <span className="sep">/</span>
                <span className="txt">By the Numbers</span>
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="headline" style={{marginTop: 20, maxWidth:'20ch'}}>
                Five years. Forty schools. Zero missed terms.
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="stat">
              <div className="stat-num">
                {s.num}<span className="unit">{s.unit}</span>
              </div>
              <div className="stat-label">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Problem, Services, Stats });
