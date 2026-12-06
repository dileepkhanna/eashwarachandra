import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { CtaBand, PageHero, ProjectCard } from '../components/ui.jsx';
import { IMG, PROJECTS } from '../data.js';

const FILTERS = [['all', 'All'], ['layout', 'Layouts'], ['apartment', 'Apartments'], ['ongoing', 'Ongoing'], ['upcoming', 'Upcoming']];

export default function Projects() {
  const [params] = useSearchParams();
  const initial = FILTERS.some(([k]) => k === params.get('type')) ? params.get('type') : 'all';
  const [f, setF] = useState(initial);
  const list = PROJECTS.filter((p) => f === 'all' || p.type === f || p.statusKey === f);

  return (
    <>
      <PageHero
        short
        img={IMG.land}
        crumbs={[['Projects']]}
        title="Our projects"
        sub="Layouts and apartments, each with its approval details shown up front."
      />

      <section className="sec" style={{ paddingTop: 70 }}>
        <div className="wrap">
          <div className="sec-head">
            <div className="tabs" role="group" aria-label="Filter projects">
              {FILTERS.map(([k, l]) => (
                <button key={k} className={f === k ? 'on' : ''} onClick={() => setF(k)}>{l}</button>
              ))}
            </div>
            <p className="muted">{list.length} {list.length === 1 ? 'project' : 'projects'}</p>
          </div>

          {list.length ? (
            <div className="pgrid">
              {list.map((p) => <ProjectCard key={p.slug} p={p} />)}
            </div>
          ) : (
            <p className="lead">No projects match this filter yet.</p>
          )}
        </div>
      </section>

      <section className="sec cream" style={{ paddingTop: 90, paddingBottom: 90 }}>
        <div className="wrap">
          <div className="cards3">
            {[['shield', 'Approvals first', 'Authority approval and RERA numbers appear on every project page.'],
              ['eye', 'See before you buy', 'Weekly guided site visits with pick-up on request.'],
              ['doc', 'Documents shared', 'Title documents and layout plans available for your lawyer.']].map(([i, h, p]) => (
              <div key={h} className="ccard rv"><span className="ico"><Icon n={i} /></span><b>{h}</b><small>{p}</small></div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 50 }} className="rv">
            <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)' }}>Not sure which project <em className="s">fits?</em></h2>
            <p className="lead" style={{ margin: '14px auto 28px' }}>Tell us your budget and preferred area.</p>
            <Link className="btn btn-blue" to="/contact">Talk to us <Icon n="arrow" /></Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
