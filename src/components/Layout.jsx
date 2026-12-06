import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from './Icon.jsx';
import { useRevealOnRoute } from './hooks.jsx';
import { PROJECTS, U, PHONE, PHONE_TXT, WA, EMAIL, SHOW_SAMPLE_BADGE } from '../data.js';

export function Brand({ to = '/' }) {
  return (
    <Link className="brand" to={to} aria-label="Eashwara Chandras Infra, home">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#1257A8" />
        <path d="M12 38V19l6-4v23zM20 38V13l6-4v29z" fill="#fff" />
        <path d="M28 38V10l8 6v22z" fill="#fff" opacity=".92" />
      </svg>
      <span><b>EASHWARA CHANDRAS</b><small>INFRA PRIVATE LTD</small></span>
    </Link>
  );
}

function Header({ solid }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const on = () => setScrolled(scrollY > 40);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);

  const cls = 'hdr' + (solid ? ' solid' : '') + (scrolled ? ' scrolled' : '');
  const projectsActive = pathname.startsWith('/projects');
  return (
    <>
      <header className={cls}>
        <div className="wrap">
          <Brand />
          <nav className="nav" aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <div className="dd">
              <button aria-haspopup="true" style={projectsActive ? { color: 'var(--gold)' } : undefined}>
                Projects <Icon n="chev" />
              </button>
              <div className="dd-menu">
                {PROJECTS.map((p) => (
                  <Link key={p.slug} to={`/projects/${p.slug}`}>
                    <img src={U(p.img, 160)} alt="" />
                    <span><b>{p.name}</b><small>{p.loc}</small></span>
                  </Link>
                ))}
                <Link to="/projects" style={{ justifyContent: 'center', fontWeight: 600, color: 'var(--blue)' }}>View all projects</Link>
              </div>
            </div>
            <NavLink to="/construction">Construction</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <Link className="btn btn-gold" to="/contact">Book a site visit <Icon n="arrow" /></Link>
          </nav>
          <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      <nav className="mnav" aria-label="Mobile">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/construction">Construction</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link className="btn btn-blue" to="/contact">Book a site visit</Link>
      </nav>
    </>
  );
}

function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <h2>Let's find the right plot or home <em className="s">for you.</em></h2>
          <div className="btn-row">
            <Link className="btn btn-gold" to="/contact">Book a site visit <Icon n="arrow" /></Link>
            <a className="btn btn-glass" href={`tel:${PHONE}`}><Icon n="phone" /> {PHONE_TXT}</a>
          </div>
        </div>
        <div className="ftr-grid">
          <div>
            <Brand />
            <p>Approved layouts and quality apartments in Andhra Pradesh and Telangana, built with practices from the promoter's construction work in the USA.</p>
            <div className="socials">
              <a href="#" aria-label="Instagram"><Icon n="insta" /></a>
              <a href="#" aria-label="Facebook"><Icon n="fb" /></a>
              <a href="#" aria-label="YouTube"><Icon n="yt" /></a>
              <a href="#" aria-label="LinkedIn"><Icon n="li" /></a>
            </div>
          </div>
          <div>
            <h4>Projects</h4>
            <ul>{PROJECTS.map((p) => <li key={p.slug}><Link to={`/projects/${p.slug}`}>{p.name}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/construction">Construction</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/legal">Privacy &amp; terms</Link></li>
              <li><Link to="/legal#rera">RERA information</Link></li>
            </ul>
          </div>
          <div>
            <h4>Office</h4>
            <ul>
              <li>Sample address line,<br />Hyderabad, Telangana</li>
              <li><a href={`tel:${PHONE}`}>{PHONE_TXT}</a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li>Mon–Sat · 10 am – 6 pm</li>
            </ul>
          </div>
        </div>
        <div className="ftr-bot">
          <span>© 2026 Eashwara Chandras Infra Private Limited. All rights reserved.</span>
          <span>Images are indicative. Verify RERA details on the official authority website.</span>
        </div>
        <div className="ftr-big" aria-hidden="true">EASHWARA</div>
      </div>
    </footer>
  );
}

function Floating() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(scrollY > 900);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <>
      <a className="wa" href={WA} aria-label="Chat on WhatsApp"><Icon n="wa" /></a>
      <button className={'totop' + (show ? ' show' : '')} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>
        <Icon n="arrow" />
      </button>
      {SHOW_SAMPLE_BADGE && <div className="sample">Reference design · sample content</div>}
      <nav className="mbar" aria-label="Quick actions">
        <a href={`tel:${PHONE}`}><Icon n="phone" />Call</a>
        <a href={WA}><Icon n="wa" />WhatsApp</a>
        <Link to="/contact"><Icon n="pin" />Site visit</Link>
      </nav>
    </>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  useRevealOnRoute();

  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 80);
      return () => clearTimeout(t);
    }
    scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  const solid = pathname.startsWith('/legal');
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header solid={solid} />
      <main id="main"><Outlet /></main>
      <Footer />
      <Floating />
    </>
  );
}
