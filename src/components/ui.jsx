import { useEffect, useState, useId } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { U, IMG, FAQ } from '../data.js';

/* ---------- inner page hero ---------- */
export function PageHero({ img, crumbs = [], badges = [], title, sub, short, children }) {
  return (
    <section className={'phero' + (short ? ' short' : '')}>
      <img src={U(img, 2000)} alt="" />
      <div className="wrap">
        <div className="crumbs">
          <Link to="/">Home</Link>
          {crumbs.map(([label, to], i) => (
            <span key={i}>/ {to ? <Link to={to}>{label}</Link> : label}</span>
          ))}
        </div>
        {badges.length > 0 && (
          <div className="badges">{badges.map((b) => <span key={b} className="badge"><i />{b}</span>)}</div>
        )}
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
        {children}
      </div>
    </section>
  );
}

/* ---------- video modal ---------- */
export function VideoModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const esc = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open, onClose]);
  return (
    <div className={'modal' + (open ? ' open' : '')} role="dialog" aria-modal="true" aria-label="Video" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="box">
        <button className="x" aria-label="Close" onClick={onClose}>✕</button>
        <div>
          <h3 style={{ color: '#fff', marginBottom: 10 }}>Project film goes here</h3>
          <p>Upload a drone or walkthrough video to YouTube or Vimeo and embed it here.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- gallery + lightbox ---------- */
export function Gallery({ items }) {
  const [idx, setIdx] = useState(-1);
  const open = idx >= 0;
  const n = items.length;
  useEffect(() => {
    if (!open) return;
    const key = (e) => {
      if (e.key === 'Escape') setIdx(-1);
      if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % n);
      if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + n) % n);
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open, n]);
  const cur = items[Math.max(idx, 0)];
  return (
    <>
      <div className="gal">
        {items.map((g, i) => (
          <button key={g.id} className={'rv' + (i % 3 ? ' d' + (i % 3) : '')} onClick={() => setIdx(i)} aria-label={`Open ${g.cap}`}>
            <img src={U(g.id, 700)} alt={g.cap} loading="lazy" />
          </button>
        ))}
      </div>
      <div className={'lb' + (open ? ' open' : '')} role="dialog" aria-modal="true" aria-label="Image viewer" onClick={(e) => e.target === e.currentTarget && setIdx(-1)}>
        {open && <img src={U(cur.id, 1800)} alt={cur.cap} />}
        <button className="x" aria-label="Close" onClick={() => setIdx(-1)}>✕</button>
        <button className="pv" aria-label="Previous" onClick={() => setIdx((i) => (i - 1 + n) % n)}>‹</button>
        <button className="nx" aria-label="Next" onClick={() => setIdx((i) => (i + 1) % n)}>›</button>
        <div className="cap">{open && `${idx + 1} / ${n}  ·  ${cur.cap}`}</div>
      </div>
    </>
  );
}

/* ---------- floating-label field ---------- */
export function Field({ label, as = 'input', children, ...rest }) {
  const id = useId();
  const Tag = as;
  return (
    <div className="field">
      <Tag id={id} placeholder={as === 'select' ? undefined : ' '} {...rest}>{children}</Tag>
      <label htmlFor={id}>{label}</label>
    </div>
  );
}

/* ---------- enquiry form (demo: nothing is sent) ---------- */
export function EnquiryForm({ glass, projectOptions, defaultProject, button = 'Request a site visit', extra }) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => { e.preventDefault(); setSent(true); e.target.reset(); };
  return (
    <form className={'form' + (glass ? ' glass' : '') + (sent ? ' sent' : '')} onSubmit={onSubmit} aria-label="Enquiry form">
      <Field label="Your name" name="name" required autoComplete="name" />
      <Field label="Phone / WhatsApp" name="phone" type="tel" required autoComplete="tel" />
      {projectOptions && (
        <Field label="Project" as="select" name="project" defaultValue={defaultProject}>
          {projectOptions.map((o) => <option key={o}>{o}</option>)}
        </Field>
      )}
      {extra}
      <label className="consent">
        <input type="checkbox" required /> <span>I agree to be contacted about my enquiry. See <Link to="/legal#privacy">privacy policy</Link>.</span>
      </label>
      <button className="btn btn-gold" type="submit">{button} <Icon n="arrow" /></button>
      <div className="ok" role="status">Thank you. We'll call you soon. (Demo: nothing was sent.)</div>
    </form>
  );
}

/* ---------- FAQ ---------- */
export function Faq({ items = FAQ }) {
  return (
    <div className="acc rv d1">
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}>
          <summary>{q}<i /></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

/* ---------- project card ---------- */
export function ProjectCard({ p, className = '', delay = '' }) {
  const soon = p.statusKey === 'upcoming';
  return (
    <Link className={`pcard ${className}`} to={`/projects/${p.slug}`}>
      <img src={U(p.img, 1200)} alt={`${p.name}`} loading="lazy" />
      <div className="pcard-body">
        <span className="badge"><i style={soon ? { background: '#FBBF24', boxShadow: '0 0 0 4px rgba(251,191,36,.25)' } : undefined} />{p.status}</span>
        <h3>{p.name}</h3>
        <p><Icon n="pin" />{p.loc}</p>
        <div className="pmeta"><span>{p.meta} · {p.rera}</span><span className="go"><Icon n="arrow" /></span></div>
      </div>
    </Link>
  );
}

/* ---------- closing CTA band with form ---------- */
export function CtaBand({ title = <>See it in person. <em className="s">We'll drive.</em></>, text = "Share your details and preferred day. We'll call within one working day to confirm. (Sample commitment.)", projectName }) {
  const options = ['Sample Residency (Hyderabad)', 'Sample Layout One', 'Sample Layout Two', 'Sample Layout Three', 'Not sure yet'];
  return (
    <section className="sec-sm" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="ctab rv" id="enquire">
          <img src={U(IMG.home, 1800)} alt="" loading="lazy" />
          <div>
            <span className="eyebrow" style={{ color: 'var(--gold)' }}>Site visits every week</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <EnquiryForm glass projectOptions={options} defaultProject={projectName} />
        </div>
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, children, lead }) {
  return (
    <div className="sec-head">
      <div className="rv"><span className="eyebrow">{eyebrow}</span><h2>{children}</h2></div>
      {lead && <p className="lead rv d1">{lead}</p>}
    </div>
  );
}
