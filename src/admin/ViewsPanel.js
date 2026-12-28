import { useEffect, useState } from 'react';
import { loadViews } from './api';

const nice = (date, options = { day: 'numeric', month: 'short' }) => new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', options);
const sum = (days, key) => days.reduce((total, d) => total + d[key], 0);
const plural = (n, one, many) => `${n.toLocaleString('en-IN')} ${n === 1 ? one : many}`;

export default function ViewsPanel({ onSignedOut }) {
  const [views, setViews] = useState(null);
  const [error, setError] = useState('');
  const [picked, setPicked] = useState(null); // the day under the mouse or keyboard

  useEffect(() => {
    loadViews().then(setViews).catch((err) => (err.status === 401 ? onSignedOut() : setError(err.message)));
  }, [onSignedOut]);

  if (error) return <p className="admin-message error" role="alert">{error}</p>;
  if (!views) return <p>Loading…</p>;

  const { days, sources } = views;
  const today = days[days.length - 1];
  const most = Math.max(...days.map((d) => d.visits), 1);
  const shown = days[picked] ?? today;

  return (
    <section>
      <div className="views-tiles">
        <div><span>People</span><strong>{views.people.toLocaleString('en-IN')}</strong><small>All time</small></div>
        <div><span>Visits</span><strong>{views.visits.toLocaleString('en-IN')}</strong><small>All time</small></div>
        <div><span>Today</span><strong>{today.visits}</strong><small>visits</small></div>
        <div><span>Last 7 days</span><strong>{sum(days.slice(-7), 'visits')}</strong><small>visits</small></div>
      </div>

      <div className="admin-form">
        <div className="views-head">
          <h2>Visits in the last 30 days</h2>
          <p role="status">{nice(shown.date)}: {plural(shown.visits, 'visit', 'visits')}, {plural(shown.people, 'new person', 'new people')}</p>
        </div>
        <div className="views-chart" onPointerLeave={() => setPicked(null)}>
          <span className="views-top">{most}</span>
          {days.map((d, i) => (
            <button key={d.date} type="button" aria-label={`${nice(d.date)}: ${plural(d.visits, 'visit', 'visits')}`}
              onPointerEnter={() => setPicked(i)} onFocus={() => setPicked(i)} onClick={() => setPicked(i)}>
              <i style={{ height: `${(d.visits / most) * 100}%` }} />
            </button>
          ))}
        </div>
        <div className="views-axis"><span>{nice(days[0].date)}</span><span>Today</span></div>
      </div>

      <div className="admin-form">
        <h2>Where they came from</h2>
        {sources.length === 0 && <p>No visits yet.</p>}
        <ul className="views-sources">
          {sources.map((s) => (
            <li key={s.name}>
              <span>{s.name}</span><b>{s.visits}</b>
              <i style={{ width: `${(s.visits / sources[0].visits) * 100}%` }} />
            </li>
          ))}
        </ul>
      </div>

      <p className="admin-note">
        {views.since ? `Counting since ${nice(views.since, { day: 'numeric', month: 'long', year: 'numeric' })}. ` : ''}
        A person is one browser, so someone using a phone and a laptop counts twice. Your own visits are left out on
        every browser where you have opened this admin page. Apps often hide where a visitor came from; those visits
        count as “Direct or QR code”.
      </p>
    </section>
  );
}
