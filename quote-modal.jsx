/* global React, ArrowRight, Check, X, AlertIcon */
const { useState: useStateM, useEffect: useEffectM } = React;

function QuoteModal({ open, onClose }) {
  const [data, setData] = useStateM({
    name: '', school: '', email: '', phone: '', role: '', services: [], volume: '', notes: '',
  });
  const [errors, setErrors] = useStateM({});
  const [submitted, setSubmitted] = useStateM(false);

  useEffectM(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffectM(() => {
    if (open) {
      setSubmitted(false);
      setErrors({});
    }
  }, [open]);

  const set = (k, v) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const toggleService = (s) => {
    setData((d) => ({
      ...d,
      services: d.services.includes(s) ? d.services.filter(x => x !== s) : [...d.services, s],
    }));
    if (errors.services) setErrors((er) => ({ ...er, services: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!data.name.trim()) e.name = 'Your name is required.';
    if (!data.school.trim()) e.school = 'School name is required.';
    if (!data.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Please enter a valid email.';
    if (!data.role) e.role = 'Please select a role.';
    if (data.services.length === 0) e.services = 'Select at least one service.';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
  };

  if (!open) return null;

  const svcOptions = [
    'Uniforms', 'Stationery', 'Phone Pouches', 'Furniture & Sports',
    'Event Merchandise', 'B2B Sourcing',
  ];

  return (
    <div className={`modal-backdrop ${open ? 'open' : ''}`} onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {submitted ? (
          <div className="modal-success">
            <div className="success-icon"><Check size={28} /></div>
            <div>
              <div style={{fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em'}}>Request received.</div>
              <div style={{color:'var(--muted)', marginTop: 8, maxWidth: '36ch'}}>
                A member of our team will reply with a tailored quote within 24 hours.
              </div>
            </div>
            <button className="btn btn-ghost" onClick={onClose}>Close</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <div className="modal-head">
              <div>
                <div className="modal-title">Request a Quote</div>
                <div className="modal-sub">We'll reply within 24 hours with a tailored estimate.</div>
              </div>
              <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
                <X />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-row">
                <div className={`field ${errors.name ? 'error' : ''}`}>
                  <label>Your name</label>
                  <input value={data.name} onChange={(e) => set('name', e.target.value)} placeholder="Aisha Al Mansouri" />
                  {errors.name && <div className="field-error"><AlertIcon /> {errors.name}</div>}
                </div>
                <div className={`field ${errors.school ? 'error' : ''}`}>
                  <label>School</label>
                  <input value={data.school} onChange={(e) => set('school', e.target.value)} placeholder="GEMS Wellington Academy" />
                  {errors.school && <div className="field-error"><AlertIcon /> {errors.school}</div>}
                </div>
              </div>
              <div className="form-row">
                <div className={`field ${errors.email ? 'error' : ''}`}>
                  <label>Work email</label>
                  <input type="email" value={data.email} onChange={(e) => set('email', e.target.value)} placeholder="a.mansouri@school.ae" />
                  {errors.email && <div className="field-error"><AlertIcon /> {errors.email}</div>}
                </div>
                <div className="field">
                  <label>Phone</label>
                  <input value={data.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+971 50 123 4567" />
                </div>
              </div>
              <div className="form-row">
                <div className={`field ${errors.role ? 'error' : ''}`}>
                  <label>Your role</label>
                  <select value={data.role} onChange={(e) => set('role', e.target.value)}>
                    <option value="">Select a role…</option>
                    <option>Head of Operations</option>
                    <option>Principal</option>
                    <option>Director of Procurement</option>
                    <option>Business Manager</option>
                    <option>Other</option>
                  </select>
                  {errors.role && <div className="field-error"><AlertIcon /> {errors.role}</div>}
                </div>
                <div className="field">
                  <label>Student count</label>
                  <select value={data.volume} onChange={(e) => set('volume', e.target.value)}>
                    <option value="">Select…</option>
                    <option>Under 500</option>
                    <option>500 – 1,500</option>
                    <option>1,500 – 3,000</option>
                    <option>3,000+</option>
                  </select>
                </div>
              </div>
              <div className={`field ${errors.services ? 'error' : ''}`}>
                <label>Services needed</label>
                <div style={{display:'flex', flexWrap:'wrap', gap: 8}}>
                  {svcOptions.map((s) => {
                    const on = data.services.includes(s);
                    return (
                      <button
                        type="button"
                        key={s}
                        onClick={() => toggleService(s)}
                        style={{
                          padding: '8px 14px',
                          fontSize: 13,
                          borderRadius: 999,
                          border: `1px solid ${on ? 'var(--orange)' : 'var(--hairline)'}`,
                          background: on ? 'var(--orange-soft)' : '#fff',
                          color: on ? 'var(--orange)' : 'var(--ink)',
                          cursor: 'pointer',
                          fontWeight: 500,
                          transition: 'all 140ms',
                        }}
                      >
                        {on ? '✓ ' : ''}{s}
                      </button>
                    );
                  })}
                </div>
                {errors.services && <div className="field-error"><AlertIcon /> {errors.services}</div>}
              </div>
              <div className="field">
                <label>Additional details (optional)</label>
                <textarea value={data.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Anything specific — timelines, special requirements, current vendors you're replacing…" />
              </div>
            </div>
            <div className="modal-foot">
              <div className="fine">No obligation. We'll reply within one business day.</div>
              <button type="submit" className="btn btn-primary">Submit request <ArrowRight /></button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { QuoteModal });
