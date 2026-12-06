import { Fragment, useState } from 'react';
import Icon from '../components/Icon.jsx';
import PlotMap from '../components/PlotMap.jsx';
import { useScrollSpy } from '../components/hooks.jsx';
import { EnquiryForm, Field, Gallery, PageHero, ProjectCard } from '../components/ui.jsx';
import { GALLERY, IMG, PHONE, PROJECTS, WA } from '../data.js';

const AMENITIES = [['road', '40 ft & 33 ft roads'], ['drop', 'Underground drainage'], ['light', 'Street lighting'], ['tree', 'Landscaped park'], ['wall', 'Compound wall'], ['gate', 'Entrance arch'], ['child', "Children's play area"], ['power', 'Power connection'], ['cctv', 'CCTV at entrance']];
const DIST = [['road', 'Highway', '00 min'], ['plane', 'Airport', '00 min'], ['school', 'Schools & colleges', '00 min'], ['hospital', 'Hospital', '00 min'], ['rail', 'Railway station', '00 min']];
const SECTIONS = [['overview', 'Overview'], ['plots', 'Plot map'], ['location', 'Location'], ['gallery', 'Gallery'], ['more', 'More projects']];

export function ReraBox({ rows, site, siteLabel }) {
  return (
    <div className="rera">
      <span className="ico"><Icon n="shield" /></span>
      <dl>
        {rows.map(([k, v]) => <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>)}
        <dt>Verify at</dt>
        <dd><a href={site} target="_blank" rel="noreferrer">{siteLabel}</a></dd>
      </dl>
    </div>
  );
}

export function SubNav({ sections }) {
  const active = useScrollSpy(sections.map(([id]) => id));
  return (
    <div className="subnav">
      <div className="wrap">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}
            onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}>
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

export function AsideCard({ title, price, priceNote, project, plot, button }) {
  return (
    <aside className="aside" id="enquire">
      <h3>{title}</h3>
      <div className="price">{price} <small>{priceNote}</small></div>
      <EnquiryForm
        button={button}
        extra={plot ? <Field label="Plot" name="plot" value={plot} readOnly /> : null}
      />
      <div className="alt">
        <a href={`tel:${PHONE}`}><Icon n="phone" />Call</a>
        <a href={WA}><Icon n="wa" />WhatsApp</a>
      </div>
    </aside>
  );
}

export default function LayoutProject({ project }) {
  const [plot, setPlot] = useState('');
  const seed = project.slug.length * 3 + 1;
  const others = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageHero
        img={project.img}
        crumbs={[['Projects', '/projects'], [project.name]]}
        badges={['Open plots', project.status]}
        title={project.name}
        sub={`${project.loc}. Approved open plots with wide roads, drainage and parks.`}
      >
        <div className="kfacts">
          <div><small>Total area</small><b>{project.acres}</b></div>
          <div><small>Plots</small><b>{project.plots}</b></div>
          <div><small>Plot sizes</small><b>{project.meta}</b></div>
          <div><small>Price</small><b>{project.price}</b></div>
        </div>
      </PageHero>

      <SubNav sections={SECTIONS} />

      <div className="wrap pd">
        <div>
          <section id="overview">
            <span className="eyebrow">Overview</span>
            <h2>Plots ready for <em className="s">registration</em></h2>
            <p className="lead">{project.name} is a gated layout in {project.loc.replace('Sample Location, ', '')} with planned roads, drainage and green space. Description to be replaced with the final project text.</p>
            <div className="amen">
              {AMENITIES.map(([i, l]) => <div key={l}><Icon n={i} />{l}</div>)}
            </div>
            <ReraBox
              rows={[['Authority approval', '[to be added]'], ['LP / permit no.', '[to be added]'], ['RERA no.', '[to be added]']]}
              site="https://rera.ap.gov.in" siteLabel="rera.ap.gov.in"
            />
            <p className="muted" style={{ marginTop: 10, fontSize: '.85rem' }}>Every project page must show these before it goes live.</p>
          </section>

          <section id="plots">
            <span className="eyebrow">Master plan</span>
            <h2>Choose your <em className="s">plot</em></h2>
            <p className="lead">Tap a plot to see its size and facing.</p>
            <PlotMap seed={seed} onEnquire={setPlot} />
          </section>

          <section id="location">
            <span className="eyebrow">Location</span>
            <h2>Well connected, <em className="s">easy to reach</em></h2>
            <div className="loc">
              <iframe title="Project location map" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=78.2%2C17.2%2C78.7%2C17.6&layer=mapnik" />
              <ul className="dist">
                {DIST.map(([i, l, d]) => <li key={l}><Icon n={i} />{l}<b>{d}</b></li>)}
              </ul>
            </div>
            <p className="muted" style={{ marginTop: 10, fontSize: '.85rem' }}>Map and distances are placeholders. Distances must be accurate before launch.</p>
          </section>

          <section id="gallery">
            <span className="eyebrow">Gallery</span>
            <h2>Take a <em className="s">look around</em></h2>
            <div style={{ marginTop: 28 }}><Gallery items={GALLERY.slice(0, 4)} /></div>
            <a className="btn btn-line" href="#" style={{ marginTop: 10 }} onClick={(e) => e.preventDefault()}>
              <Icon n="download" /> Download brochure (PDF)
            </a>
          </section>

          <section id="more" style={{ borderBottom: 0 }}>
            <span className="eyebrow">More projects</span>
            <h2>You may also <em className="s">like</em></h2>
            <div className="pgrid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', marginTop: 28 }}>
              {others.map((p) => <ProjectCard key={p.slug} p={p} />)}
            </div>
          </section>
        </div>

        <AsideCard title="Enquire about this layout" price={project.price} priceNote="" project={project.name} plot={plot} button="Request a call back" />
      </div>
    </>
  );
}
