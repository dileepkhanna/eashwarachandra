import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { CtaBand, PageHero, SectionHead } from '../components/ui.jsx';
import { IMG, U } from '../data.js';

const PILLARS = [
  ['clip', 'Plan first', 'Drawings, approvals and a work schedule are agreed before the first excavation.'],
  ['flask', 'Test the materials', 'Cement, steel and concrete are checked and the results are recorded. (Sample text; confirm actual practice.)'],
  ['eye', 'Supervise daily', 'A site engineer inspects work each day and signs off each stage.'],
  ['helmet', 'Work safely', 'Helmets, barricades and site rules apply to every worker and visitor.'],
  ['camera', 'Keep records', 'Dated photos and stage reports are shared with buyers.'],
  ['key', 'Finish clean', 'A final inspection list is completed before handover.']
];

const STAGES = [
  ['01', 'Planning & approvals', 'Survey, drawings and authority approvals are completed and filed before work begins.'],
  ['02', 'Foundation', 'Soil conditions are checked, reinforcement is inspected and concrete is tested before sign-off.'],
  ['03', 'Structure', 'Columns, beams and slabs are checked at each pour. Photos and cube-test results are logged.'],
  ['04', 'Finishing', 'Masonry, plastering, plumbing, electrical and fittings follow written specifications.'],
  ['05', 'Handover', 'A final inspection list is closed out and documents are handed to the owner.']
];

export default function Construction() {
  return (
    <>
      <PageHero
        img={IMG.site}
        crumbs={[['Construction']]}
        title="How we build"
        sub="Planning, supervision and records on every site. Practices informed by the promoter's construction experience in the USA."
      />

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Our method" lead="Six habits we follow on every project, whatever its size.">
            Quality is a <em className="s">routine</em>, not a promise
          </SectionHead>
          <div className="pillars">
            {PILLARS.map(([i, h, p], k) => (
              <div key={h} className={'pillar rv' + (k % 3 ? ' d' + (k % 3) : '')}>
                <span className="ico"><Icon n={i} /></span>
                <h3>{h}</h3><p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark">
        <div className="wrap usa">
          <div className="rv">
            <span className="eyebrow">Experience from the USA</span>
            <h2>Why it matters <em className="s">to you</em></h2>
            <p className="lead" style={{ marginTop: 22 }}>Placeholder. This section will describe the promoter's USA work in concrete terms: years, project types and what we apply here. We only publish what the promoter confirms.</p>
            <ul className="checks">
              {['Stage-by-stage inspections (sample)', 'Written safety rules (sample)', 'Clear documentation (sample)'].map((t) => (
                <li key={t}><i><Icon n="check" /></i><div><b>{t}</b></div></li>
              ))}
            </ul>
          </div>
          <div className="collage rv d2">
            <img src={U(IMG.site, 1000)} alt="Sample construction site" loading="lazy" />
            <img src={U(IMG.plans, 800)} alt="Sample drawings" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead eyebrow="Stage by stage">From drawing to <em className="s">handover</em></SectionHead>
          <div style={{ borderBottom: '1px solid var(--line)' }}>
            {STAGES.map(([n, h, p]) => (
              <div key={n} className="mile rv" style={{ borderTopColor: 'var(--line)' }}>
                <b>{n}</b>
                <div><h3>{h}</h3><p className="muted">{p}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec cream">
        <div className="wrap two">
          <div className="rv">
            <span className="eyebrow">Coming next</span>
            <h2>Build on <em className="s">your plot</em></h2>
            <p className="lead" style={{ margin: '20px 0 26px' }}>Turnkey villas and homes for plot owners, using the same checks we apply to our own projects.</p>
            <div className="notice">Services for outside clients are shown as a future offering. Confirm with the company before launch.</div>
            <Link className="btn btn-blue" to="/contact" style={{ marginTop: 28 }}>Ask about building <Icon n="arrow" /></Link>
          </div>
          <div className="img-r rv d2" style={{ height: 440 }}><img src={U(IMG.villa, 1200)} alt="Sample villa" loading="lazy" /></div>
        </div>
      </section>

      <CtaBand title={<>See a site <em className="s">in person.</em></>} text="We will walk you through the work in progress." />
    </>
  );
}
