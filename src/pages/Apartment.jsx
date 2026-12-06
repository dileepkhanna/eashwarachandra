import { useState } from 'react';
import Icon from '../components/Icon.jsx';
import { Gallery, PageHero } from '../components/ui.jsx';
import { AsideCard, ReraBox, SubNav } from './LayoutProject.jsx';
import { GALLERY, IMG, PROJECTS, U } from '../data.js';

const SECTIONS = [['overview', 'Overview'], ['plans', 'Floor plans'], ['progress', 'Progress'], ['emi', 'EMI'], ['gallery', 'Gallery']];
const AMEN = [['gym', 'Clubhouse & gym'], ['child', "Children's play area"], ['car', 'Covered parking'], ['power', 'Power backup'], ['cctv', '24/7 security & CCTV'], ['tree', 'Landscaped garden'], ['pool', 'Swimming pool'], ['users', 'Community hall'], ['drop', '24 h water supply']];

const FP = {
  '2bhk': { label: '2 BHK', area: '1,150', beds: 2, baths: 2, balc: 1, rooms: [[0, 0, 160, 130, 'Bedroom 1'], [160, 0, 120, 130, 'Bath · Utility'], [280, 0, 120, 130, 'Bedroom 2'], [0, 130, 240, 170, 'Living + Dining'], [240, 130, 160, 90, 'Kitchen'], [240, 220, 160, 80, 'Balcony']] },
  '25bhk': { label: '2.5 BHK', area: '1,400', beds: 2, baths: 2, balc: 1, rooms: [[0, 0, 140, 130, 'Bedroom 1'], [140, 0, 100, 130, 'Study'], [240, 0, 160, 130, 'Bedroom 2'], [0, 130, 220, 170, 'Living + Dining'], [220, 130, 180, 80, 'Kitchen'], [220, 210, 90, 90, 'Balcony'], [310, 210, 90, 90, 'Bath']] },
  '3bhk': { label: '3 BHK', area: '1,750', beds: 3, baths: 3, balc: 2, rooms: [[0, 0, 130, 120, 'Bedroom 1'], [130, 0, 140, 120, 'Master Bedroom'], [270, 0, 130, 120, 'Bedroom 3'], [0, 120, 90, 80, 'Bath 1'], [0, 200, 90, 100, 'Bath 2'], [90, 120, 210, 180, 'Living + Dining'], [300, 120, 100, 90, 'Kitchen'], [300, 210, 100, 90, 'Balcony']] }
};
const fill = (l) => /Bed/.test(l) ? '#E4EEF9' : /Living/.test(l) ? '#F3EADB' : /Kitchen/.test(l) ? '#E6F2E6' : /Balcony/.test(l) ? '#EAF4F4' : '#EEEFF2';

function FloorPlans() {
  const [k, setK] = useState('2bhk');
  const d = FP[k];
  return (
    <>
      <div className="tabs" style={{ marginTop: 28 }} role="group" aria-label="Choose unit type">
        {Object.entries(FP).map(([key, v]) => <button key={key} className={k === key ? 'on' : ''} onClick={() => setK(key)}>{v.label}</button>)}
      </div>
      <div className="fp">
        <div className="fp-svg">
          <svg viewBox="-10 -10 420 320" role="img" aria-label={`Sample floor plan, ${d.label}`}>
            {d.rooms.map(([x, y, w, h, l]) => (
              <g key={l}>
                <rect x={x} y={y} width={w} height={h} fill={fill(l)} stroke="#0A1B33" strokeWidth="3" />
                <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="middle" fontFamily="Inter" fontSize="12" fontWeight="600" fill="#14202E">{l}</text>
              </g>
            ))}
            <rect x="0" y="0" width="400" height="300" fill="none" stroke="#0A1B33" strokeWidth="6" />
          </svg>
        </div>
        <ul className="fp-spec">
          <li><span>Super built-up area</span><b>{d.area} sq. ft</b></li>
          <li><span>Bedrooms</span><b>{d.beds}</b></li>
          <li><span>Bathrooms</span><b>{d.baths}</b></li>
          <li><span>Balconies</span><b>{d.balc}</b></li>
        </ul>
      </div>
      <p className="muted" style={{ fontSize: '.85rem' }}>Indicative sample plans. Replace with approved floor plans.</p>
    </>
  );
}

function Emi() {
  const [v, setV] = useState({ price: 85, down: 20, rate: 8.75, yrs: 20 });
  const set = (k) => (e) => setV({ ...v, [k]: +e.target.value });
  const inr = (x) => '₹ ' + Math.round(x).toLocaleString('en-IN');
  const lakh = (x) => (x >= 100 ? '₹ ' + (x / 100).toFixed(2) + ' Cr' : '₹ ' + x + ' L');
  const P = v.price * 1e5 * (1 - v.down / 100), r = v.rate / 1200, n = v.yrs * 12;
  const m = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  return (
    <>
      <form className="emi" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label>Property price <b>{lakh(v.price)}</b><input type="range" min="30" max="300" step="5" value={v.price} onChange={set('price')} /></label>
          <label>Down payment <b>{v.down}%</b><input type="range" min="10" max="60" step="5" value={v.down} onChange={set('down')} /></label>
          <label>Interest rate <b>{v.rate}%</b><input type="range" min="6.5" max="12" step="0.25" value={v.rate} onChange={set('rate')} /></label>
          <label>Tenure <b>{v.yrs} yrs</b><input type="range" min="5" max="30" step="1" value={v.yrs} onChange={set('yrs')} /></label>
        </div>
        <div className="emi-out">
          <div><small>Monthly EMI</small><div className="big">{inr(m)}</div></div>
          <div className="row2">
            <div><small>Loan amount</small><br />{inr(P)}</div>
            <div><small>Total interest</small><br />{inr(m * n - P)}</div>
          </div>
        </div>
      </form>
      <p className="muted" style={{ marginTop: 10, fontSize: '.85rem' }}>For illustration only. Actual loan terms depend on the bank.</p>
    </>
  );
}

export default function Apartment() {
  const project = PROJECTS.find((p) => p.slug === 'sample-residency');
  return (
    <>
      <PageHero
        img={IMG.apt}
        crumbs={[['Projects', '/projects'], [project.name]]}
        badges={['Apartments', project.status]}
        title={project.name}
        sub={`${project.loc}. Well-planned 2, 2.5 and 3 BHK homes.`}
      >
        <div className="kfacts">
          <div><small>Towers / floors</small><b>0 / G+0</b></div>
          <div><small>Units</small><b>000</b></div>
          <div><small>Sizes</small><b>1,150 – 1,750 sq. ft</b></div>
          <div><small>Possession</small><b>Month 20XX</b></div>
        </div>
      </PageHero>

      <SubNav sections={SECTIONS} />

      <div className="wrap pd">
        <div>
          <section id="overview">
            <span className="eyebrow">Overview</span>
            <h2>Homes designed around <em className="s">daily life</em></h2>
            <p className="lead">Description to be replaced with the final project text: location benefits, design approach and what makes the project different.</p>
            <div className="amen">{AMEN.map(([i, l]) => <div key={l}><Icon n={i} />{l}</div>)}</div>
            <ReraBox
              rows={[['Local authority permit', '[HMDA / GHMC no. to be added]'], ['Telangana RERA no.', '[to be added]']]}
              site="https://rera.telangana.gov.in" siteLabel="rera.telangana.gov.in"
            />
            <p className="muted" style={{ marginTop: 10, fontSize: '.85rem' }}>Must be shown before the project is marketed.</p>
          </section>

          <section id="plans">
            <span className="eyebrow">Floor plans</span>
            <h2>Pick the home that <em className="s">fits</em></h2>
            <FloorPlans />
          </section>

          <section id="progress">
            <span className="eyebrow">Construction progress</span>
            <h2>Dated, <em className="s">honest</em> updates</h2>
            <p className="lead">Photos and percentages are updated every month. Values below are samples.</p>
            <div className="prog">
              {[['Foundation', 100], ['Structure', 60], ['Brickwork & plastering', 25], ['Finishing', 0]].map(([l, w]) => (
                <div key={l}><span>{l}</span><span className="bar"><i data-w={w} /></span><b>{w}%</b></div>
              ))}
            </div>
            <div className="gal" style={{ columns: 4, marginTop: 34 }}>
              {[IMG.site, IMG.tower, IMG.plans, IMG.elev].map((id) => (
                <button key={id} type="button" style={{ cursor: 'default' }}><img src={U(id, 500)} alt="Sample site photo" loading="lazy" /></button>
              ))}
            </div>
          </section>

          <section id="emi">
            <span className="eyebrow">Plan your purchase</span>
            <h2>EMI <em className="s">calculator</em></h2>
            <Emi />
          </section>

          <section id="gallery" style={{ borderBottom: 0 }}>
            <span className="eyebrow">Gallery</span>
            <h2>Take a <em className="s">look around</em></h2>
            <div style={{ marginTop: 28 }}><Gallery items={GALLERY} /></div>
            <a className="btn btn-line" href="#" onClick={(e) => e.preventDefault()}><Icon n="download" /> Download brochure (PDF)</a>
          </section>
        </div>

        <AsideCard title="Book a site visit" price={project.price} priceNote="onwards" project={project.name} button="Request a site visit" />
      </div>
    </>
  );
}
