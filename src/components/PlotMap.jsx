import { useMemo, useState } from 'react';
import Icon from './Icon.jsx';

const NAMES = { a: 'Available', s: 'Sold', r: 'Reserved' };
const COLS = { a: 'var(--ok)', s: '#8A939C', r: 'var(--hold)' };

function buildPlots(seed0) {
  let seed = seed0;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const sizes = [167, 200, 240, 267];
  let n = 0;
  const plot = (facing) => {
    n++;
    const r = rnd();
    return { n, st: r < 0.55 ? 'a' : r < 0.85 ? 's' : 'r', sz: sizes[Math.floor(rnd() * 4)], f: facing };
  };
  const rows = (count, facing) => Array.from({ length: count }, () => plot(facing));
  return [
    { road: '40 FT MAIN ROAD' },
    ...rows(12, 'North'), ...rows(12, 'South'),
    { road: '33 FT ROAD' },
    { park: true }, ...rows(8, 'North'), ...rows(8, 'South'),
    { road: '33 FT ROAD' },
    ...rows(12, 'North')
  ];
}

/** Interactive plot availability map. Sample data, seeded so it is stable per project. */
export default function PlotMap({ seed = 7, onEnquire }) {
  const cells = useMemo(() => buildPlots(seed), [seed]);
  const [sel, setSel] = useState(null);
  const [filter, setFilter] = useState('all');
  const counts = useMemo(() => cells.reduce((c, x) => (x.st ? { ...c, [x.st]: c[x.st] + 1 } : c), { a: 0, s: 0, r: 0 }), [cells]);
  const selected = sel && cells.find((c) => c.n === sel);

  return (
    <>
      <div className="pm-bar">
        <div className="tabs" role="group" aria-label="Filter plots">
          {[['all', 'All plots'], ['a', `Available (${counts.a})`], ['r', `Reserved (${counts.r})`], ['s', `Sold (${counts.s})`]].map(([k, l]) => (
            <button key={k} className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>{l}</button>
          ))}
        </div>
        <div className="legend">
          <span><i style={{ background: 'var(--ok)' }} />Available</span>
          <span><i style={{ background: 'var(--hold)' }} />Reserved</span>
          <span><i style={{ background: '#B9C0C8' }} />Sold</span>
        </div>
      </div>
      <div className="pm">
        <div className="pm-grid">
          {cells.map((c, k) => {
            if (c.road) return <div key={k} className="pm-road"><span>{c.road}</span></div>;
            if (c.park) return <div key={k} className="pm-park">PARK</div>;
            const dim = filter !== 'all' && c.st !== filter;
            return (
              <button
                key={k}
                className={`plot ${c.st}${sel === c.n ? ' sel' : ''}${dim ? ' dim' : ''}`}
                aria-label={`Plot ${c.n}, ${NAMES[c.st]}`}
                onClick={() => setSel(c.n)}
              >{c.n}</button>
            );
          })}
        </div>
      </div>
      <div className="pm-info" aria-live="polite">
        {selected ? (
          <>
            <div><small>Plot</small><b>No. {selected.n}</b></div>
            <div><small>Size</small><b>{selected.sz} sq. yds</b></div>
            <div><small>Facing</small><b>{selected.f}</b></div>
            <div><small>Status</small><b style={{ color: COLS[selected.st] }}>{NAMES[selected.st]}</b></div>
            {selected.st === 'a' && (
              <a className="btn btn-blue" href="#enquire" onClick={() => onEnquire?.(`Plot ${selected.n}`)}>Enquire about this plot <Icon n="arrow" /></a>
            )}
          </>
        ) : (
          <span className="muted">Select a plot on the map to see its size, facing and status.</span>
        )}
      </div>
      <p className="muted" style={{ marginTop: 10, fontSize: '.85rem' }}>Sample plan and data. Live availability to be connected before launch.</p>
    </>
  );
}
