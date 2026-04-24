/* global React, ReactDOM, Nav, Hero, Problem, WhySchoolsource, Services, Compliance, Stats, Testimonials, Partners, FinalCTA, Footer, QuoteModal, ArrowRight,
   TweaksPanel, useTweaks, TweakSection, TweakRadio */
const { useState: useStateApp, useEffect: useEffectApp } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroLayout": "fullbleed"
}/*EDITMODE-END*/;

function StickyCTA({ onClick }) {
  const [show, setShow] = useStateApp(false);
  useEffectApp(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <button className={`sticky-cta ${show ? 'visible' : ''}`} onClick={onClick}>
      Request a Quote <ArrowRight />
    </button>
  );
}

function App() {
  const [quoteOpen, setQuoteOpen] = useStateApp(false);
  const [values, set] = useTweaks(TWEAK_DEFAULTS);
  const openQuote = () => setQuoteOpen(true);
  const closeQuote = () => setQuoteOpen(false);

  return (
    <>
      <Nav onOpenQuote={openQuote} />
      <Hero variant={values.heroLayout} onOpenQuote={openQuote} />
      <Problem />
      <WhySchoolsource />
      <Services />
      <Stats />
      <Compliance />
      <Testimonials />
      <Partners />
      <FinalCTA onOpenQuote={openQuote} />
      <Footer />

      <StickyCTA onClick={openQuote} />
      <QuoteModal open={quoteOpen} onClose={closeQuote} />

      <TweaksPanel title="Tweaks">
        <TweakSection title="Hero layout">
          <TweakRadio
            value={values.heroLayout}
            onChange={(v) => set('heroLayout', v)}
            options={[
              { value: 'fullbleed', label: 'Full-bleed video (default)' },
              { value: 'cinematic', label: 'Cinematic showcase' },
              { value: 'video', label: 'Video below hero' },
              { value: 'split', label: 'Split: text + video' },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
