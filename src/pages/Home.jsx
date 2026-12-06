import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Counter, reduceMotion } from '../components/hooks.jsx';
import { CtaBand, Faq, Gallery, ProjectCard, SectionHead, VideoModal } from '../components/ui.jsx';
import { FAQ, GALLERY, IMG, PROJECTS, TESTIMONIALS, U } from '../data.js';

const SLIDES = [IMG.land, IMG.apt, IMG.home];
const HERO_TABS = [['01 · Layouts', 'Approved open plots'], ['02 · Apartments', 'Homes in Hyderabad'], ['03 · Construction', 'Built to USA practice']];

function Hero({ onVideo }) {
  const [i, setI] = useState(0);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 60); return () => clearTimeout(t); }, []);
  useEffect(() => {
    if (reduceMotion()) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), 6000);
    return () => clearTimeout(t);
  }, [i]);
  return (
    <section className={'hero' + (loaded ? ' loaded' : '')} aria-label="Introduction">
      <div className="hero-slides" aria-hidden="true">
        {SLIDES.map((s, k) => <div key={s} className={k === i ? 'on' : ''} style={{ backgroundImage: `url(${U(s, 2000)})` }} />)}
      </div>
      <div className="scroll-hint">Scroll</div>
      <div className="wrap">
        <span className="eyebrow fade-up" style={{ color: '#E8C98D' }}>Layouts · Apartments · Construction</span>
        <h1>
          <span className="split-line"><span>From open land</span></span>
          <span className="split-line"><span>to the home you</span></span>
          <span className="split-line"><span><em className="s">live in.</em></span></span>
        </h1>
        <div className="hero-sub fade-up">
          <p>We develop approved layouts and build apartments, with construction discipline brought home from the USA.</p>
          <div className="btn-row">
            <Link className="btn btn-gold" to="/projects">Explore projects <Icon n="arrow" /></Link>
            <button className="btn btn-glass" onClick={onVideo}><Icon n="play" /> Watch film</button>
          </div>
        </div>
        <div className="hero-dots fade-up" role="tablist" aria-label="Hero slides">
          {HERO_TABS.map(([t, s], k) => (
            <button key={t} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>
              <b>{t}</b>{s}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Finder() {
  const nav = useNavigate();
  const [kind, setKind] = useState('all');
  return (
    <div className="finder"><div className="wrap">
      <form className="rv" aria-label="Find a project" onSubmit={(e) => { e.preventDefault(); nav('/projects?type=' + kind); }}>
        <label><span>Looking for</span>
          <select value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="all">All projects</option><option value="layout">Open plots</option><option value="apartment">Apartments</option>
          </select>
        </label>
        <label><span>Location</span>
          <select><option>Any location</option><option>Hyderabad</option><option>Andhra Pradesh</option><option>Telangana</option></select>
        </label>
        <label><span>Budget</span>
          <select><option>Any budget</option><option>Under ₹30 L</option><option>₹30 L – ₹75 L</option><option>₹75 L – ₹1.5 Cr</option><option>Above ₹1.5 Cr</option></select>
        </label>
        <button className="btn btn-blue" type="submit">Search <Icon n="arrow" /></button>
      </form>
    </div></div>
  );
}

const MARQUEE = ['RERA details on every project', 'Clear titles', 'Wide internal roads', 'Underground drainage', 'Bank loan assistance', 'Documented quality checks', 'Site visits every week'];

function Featured() {
  const [f, setF] = useState('all');
  const list = PROJECTS.filter((p) => f === 'all' || p.type === f).slice(0, 3);
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head">
          <div className="rv"><span className="eyebrow">Featured projects</span><h2>Places worth <em className="s">investing</em> in</h2></div>
          <div className="tabs rv d1" role="group" aria-label="Filter projects">
            {[['all', 'All'], ['layout', 'Layouts'], ['apartment', 'Apartments']].map(([k, l]) => (
              <button key={k} className={f === k ? 'on' : ''} onClick={() => setF(k)}>{l}</button>
            ))}
          </div>
        </div>
        <div className={'pgrid' + (list.length === 3 ? ' feat' : '')}>
          {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: 50 }} className="rv">
          <Link className="btn btn-line" to="/projects">View all projects <Icon n="arrow" /></Link>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const ref = useRef(null);
  const by = (dir) => ref.current.scrollBy({ left: dir * (ref.current.firstElementChild.offsetWidth + 24), behavior: 'smooth' });
  return (
    <section className="sec cream">
      <div className="wrap">
        <div className="sec-head">
          <div className="rv">
            <span className="eyebrow">Buyers' words</span>
            <h2>Trust, in their <em className="s">own words</em></h2>
            <p className="muted" style={{ marginTop: 10, fontSize: '.85rem' }}>Sample testimonials. Replace with real ones, with written permission.</p>
          </div>
          <div className="snav rv d1">
            <button aria-label="Previous" onClick={() => by(-1)}><Icon n="arrow" /></button>
            <button aria-label="Next" onClick={() => by(1)}><Icon n="arrow" /></button>
          </div>
        </div>
        <div className="tslider" ref={ref}>
          {TESTIMONIALS.map((t) => (
            <figure className="tcard" key={t.i}>
              <div><div className="stars">★★★★★</div><q>{t.q}</q></div>
              <figcaption className="who"><span>{t.i}</span><div><b>{t.n}</b><small>{t.r}</small></div></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [video, setVideo] = useState(false);
  const vref = useRef(null);

  // parallax on the video band
  useEffect(() => {
    if (reduceMotion()) return;
    const run = () => {
      const img = vref.current?.querySelector('img');
      if (!img) return;
      const r = vref.current.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) img.style.transform = `translateY(${(r.top / innerHeight) * -60}px)`;
    };
    addEventListener('scroll', run, { passive: true });
    run();
    return () => removeEventListener('scroll', run);
  }, []);

  return (
    <>
      <Hero onVideo={() => setVideo(true)} />
      <Finder />

      <section className="sec">
        <div className="wrap intro">
          <div className="rv">
            <span className="eyebrow">Who we are</span>
            <h2>One team for the <em className="s">land</em> and the <em className="s">building</em> on it.</h2>
            <p className="lead" style={{ marginTop: 22 }}>Most developers sell plots. Some build homes. We do both, so the care that goes into a layout's roads and drainage also goes into every slab and wall we build.</p>
            <Link className="arrow-link" to="/about" style={{ marginTop: 30 }}>Our story <Icon n="arrow" /></Link>
          </div>
          <div className="stats rv d2">
            <div className="stat"><Counter end={3} /><span>Ongoing layout projects</span></div>
            <div className="stat"><Counter end={1} /><span>Apartment project in Hyderabad</span></div>
            <div className="stat"><Counter end={2} /><span>Countries of construction experience</span></div>
            <div className="stat"><Counter end={100} suffix="%" /><span>Approval details shown on every project</span></div>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, k) => <span key={k}>{m}</span>)}
        </div>
      </div>

      <Featured />

      <section className="sec cream">
        <div className="wrap">
          <SectionHead eyebrow="What we do" lead="Buy a plot, buy an apartment, or let us build on land you already own.">
            Plot to home, <em className="s">under one roof</em>
          </SectionHead>
          <div className="bento">
            <Link className="tile img w2 h2 rv" to="/projects?type=layout">
              <img src={U(IMG.land, 1200)} alt="" loading="lazy" />
              <span className="num">01</span>
              <div><h3>Approved layouts</h3><p>Gated plots with wide roads, drainage, power, parks and clear titles, ready for registration.</p></div>
            </Link>
            <Link className="tile blue rv d1" to="/projects/sample-residency">
              <span className="ico"><Icon n="building" /></span>
              <div><h3>Apartments</h3><p>Planned homes in Hyderabad.</p></div>
            </Link>
            <Link className="tile rv d2" to="/construction">
              <span className="ico"><Icon n="helmet" /></span>
              <div><h3>Construction</h3><p>Stage-wise quality checks.</p></div>
            </Link>
            <Link className="tile img w2 rv d1" to="/construction">
              <img src={U(IMG.site, 1200)} alt="" loading="lazy" />
              <span className="num">04</span>
              <div><h3>Build on your plot</h3><p>Turnkey villas and homes for plot owners.</p></div>
            </Link>
          </div>
          <p className="muted rv" style={{ marginTop: 20, fontSize: '.85rem' }}>"Build on your plot" is shown as a future service. Confirm before launch.</p>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap usa">
          <div className="collage rv">
            <img src={U(IMG.house, 1000)} alt="Sample US-style home" loading="lazy" />
            <img src={U(IMG.plans, 800)} alt="Sample construction drawings" loading="lazy" />
            <div className="flag-badge">
              <Icon n="globe" className="ic" />
              <div><b>USA → India</b><small>Construction practice<br />applied to every site</small></div>
            </div>
          </div>
          <div className="rv d2">
            <span className="eyebrow">The promoter's edge</span>
            <h2>Built with lessons from <em className="s">American</em> job sites.</h2>
            <p className="lead" style={{ marginTop: 22 }}>Our promoter has managed construction in the USA, where planning, inspections and paperwork are strict. We bring the same habits to every project here.</p>
            <ul className="checks">
              {[['Inspection at every stage', 'Foundation, structure and finishing are checked and signed off.'],
                ['Written safety rules', 'Protective gear and site rules for every worker and visitor.'],
                ['Records you can see', 'Dated progress photos and reports shared with buyers.']].map(([b, s]) => (
                <li key={b}><i><Icon n="check" /></i><div><b>{b}</b><span>{s}</span></div></li>
              ))}
            </ul>
            <Link className="btn btn-gold" to="/construction">How we build <Icon n="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="How it works">Five clear steps to <em className="s">ownership</em></SectionHead>
          <div className="process">
            {[['Discover', 'Browse projects or tell us your budget and area.'], ['Visit', 'We pick you up for a guided site visit.'], ['Verify', 'Check approvals, RERA and title documents.'], ['Register', 'We help with loans and registration.'], ['Own it', 'Take possession, or start building.']].map(([h, p], k) => (
              <div key={h} className={'pstep rv' + (k ? ' d' + Math.min(k, 4) : '')}><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="vband" aria-label="Project film" ref={vref}>
        <img src={U(IMG.tower, 2000)} alt="" loading="lazy" />
        <div className="inner rv">
          <button className="play" aria-label="Play project film" onClick={() => setVideo(true)}><Icon n="play" /></button>
          <h2>See the land, the roads and the homes <em className="s">before you visit.</em></h2>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Gallery" lead="Tap any photo to view it full screen.">A closer <em className="s">look</em></SectionHead>
          <Gallery items={GALLERY} />
        </div>
      </section>

      <Testimonials />

      <section className="sec">
        <div className="wrap faq">
          <div className="faq-side rv">
            <span className="eyebrow">FAQ</span>
            <h2>Questions buyers <em className="s">ask us</em></h2>
            <p className="lead" style={{ margin: '18px 0 30px' }}>Can't find your answer? Our team replies on WhatsApp within working hours.</p>
            <Link className="btn btn-blue" to="/contact">Ask a question <Icon n="arrow" /></Link>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>

      <CtaBand />
      <VideoModal open={video} onClose={() => setVideo(false)} />
    </>
  );
}
