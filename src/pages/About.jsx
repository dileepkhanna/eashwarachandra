import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Counter } from '../components/hooks.jsx';
import { PageHero, SectionHead } from '../components/ui.jsx';
import { IMG, U } from '../data.js';

const VALUES = [
  ['shield', 'Honesty', 'We show approvals and documents before you ask.'],
  ['helmet', 'Quality', 'We inspect, record and fix before handover.'],
  ['users', 'Service', 'You have a named contact from enquiry to registration.']
];

const JOURNEY = [
  ['20XX', 'Company founded', 'A short line about how Eashwara Chandras Infra began. (Placeholder.)'],
  ['20XX', 'First layout launched', 'Details of the first layout and what was delivered. (Placeholder.)'],
  ['20XX', 'Apartments in Hyderabad', 'The move into apartment construction. (Placeholder.)'],
  ['Today', 'Three layouts and one apartment', 'Ongoing projects across Andhra Pradesh and Telangana.']
];

export default function About() {
  return (
    <>
      <PageHero
        short
        img={IMG.elev}
        crumbs={[['About']]}
        title="About us"
        sub="Eashwara Chandras Infra Private Limited develops layouts and builds apartments."
      />

      <section className="sec">
        <div className="wrap two">
          <div className="rv">
            <span className="eyebrow">Our story</span>
            <h2>Built on clear documents and <em className="s">careful work</em></h2>
            <p className="lead" style={{ marginTop: 22 }}>Placeholder. A short company story goes here: when it started, what it set out to do, and what it has delivered. Three layouts are ongoing and an apartment project is under way in Hyderabad.</p>
            <Link className="arrow-link" to="/projects" style={{ marginTop: 28 }}>See our projects <Icon n="arrow" /></Link>
          </div>
          <div className="img-r rv d2" style={{ height: 480 }}><img src={U(IMG.tower, 1200)} alt="Sample office or site" loading="lazy" /></div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap usa">
          <div className="collage rv">
            <img src={U(IMG.house, 1000)} alt="Promoter photo placeholder" loading="lazy" />
            <img src={U(IMG.site, 800)} alt="Sample construction site" loading="lazy" />
            <div className="flag-badge">
              <Icon n="globe" />
              <div><b>USA → India</b><small>Construction practice<br />applied to every site</small></div>
            </div>
          </div>
          <div className="rv d2">
            <span className="eyebrow">Promoter</span>
            <h2>Name of <em className="s">Promoter</em></h2>
            <p className="lead" style={{ marginTop: 22 }}>Placeholder profile. The promoter has managed construction in the USA. Years, project types and companies will be added once confirmed, with the promoter's permission.</p>
            <ul className="checks">
              {[['Construction management in the USA', 'Details to be added.'], ['Layout development', 'Andhra Pradesh and Telangana.'], ['Documented quality', 'Clear titles and stage-wise records.']].map(([b, s]) => (
                <li key={b}><i><Icon n="check" /></i><div><b>{b}</b><span>{s}</span></div></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Values">What we <em className="s">stand for</em></SectionHead>
          <div className="pillars">
            {VALUES.map(([i, h, p], k) => (
              <div key={h} className={'pillar rv' + (k ? ' d' + k : '')}><span className="ico"><Icon n={i} /></span><h3>{h}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark" style={{ paddingTop: 100, paddingBottom: 100 }}>
        <div className="wrap">
          <SectionHead eyebrow="Our journey">Step by <em className="s">step</em></SectionHead>
          <div className="miles">
            {JOURNEY.map(([y, h, p]) => (
              <div key={h} className="mile rv"><b>{y}</b><div><h3>{h}</h3><p className="muted" style={{ color: '#AAB8C8' }}>{p}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="stats rv" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))' }}>
            <div className="stat"><Counter end={3} /><span>Ongoing layouts</span></div>
            <div className="stat"><Counter end={1} /><span>Apartment project</span></div>
            <div className="stat"><Counter end={2} /><span>States served</span></div>
            <div className="stat"><Counter end={100} suffix="%" /><span>Approvals shown upfront</span></div>
          </div>
          <div className="ctab rv" style={{ marginTop: 60, gridTemplateColumns: '1fr auto' }}>
            <img src={U(IMG.home, 1800)} alt="" loading="lazy" />
            <div>
              <h2>Visit our <em className="s">office</em></h2>
              <p>Sample address, Hyderabad. Open Monday to Saturday (sample hours).</p>
            </div>
            <Link className="btn btn-gold" to="/contact">Contact us <Icon n="arrow" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
