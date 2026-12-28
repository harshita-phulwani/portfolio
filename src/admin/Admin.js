import { useCallback, useEffect, useState } from 'react';
import { defaults } from '../content';
import * as api from './api';
import { collections } from './collections';
import ConfirmButton from './ConfirmButton';
import ItemForm from './ItemForm';
import ResumePanel from './ResumePanel';
import ViewsPanel from './ViewsPanel';
import { ignoreThisBrowser } from '../countVisit';
import './admin.css';

const LIVE_NOTE = 'Your website updates within about a minute.';

function Login({ onSignedIn }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api.signIn(password);
      onSignedIn();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form className="admin-form admin-login" onSubmit={submit}>
      <h1>Portfolio admin</h1>
      <div className="admin-field">
        <label htmlFor="password">Password</label>
        <input id="password" type="password" autoComplete="current-password" autoFocus required
          value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {error && <p className="admin-message error" role="alert">{error}</p>}
      <button type="submit" className="admin-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  );
}

export default function Admin() {
  const [content, setContent] = useState(null);
  const [needsLogin, setNeedsLogin] = useState(false);
  const [tab, setTab] = useState('projects');
  const [editing, setEditing] = useState(null); // null, or { index } (index null = new item)
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  // Runs a request; shows the result; returns whether it worked.
  const run = useCallback(async (action, success) => {
    setBusy(true);
    setMessage(null);
    try {
      const next = await action();
      ignoreThisBrowser(); // signed in, so this is the owner and not a visitor
      setContent({
        ...next,
        projects: next.projects ?? defaults.projects,
        certifications: next.certifications ?? defaults.certifications,
      });
      if (success) setMessage({ text: `${success} ${LIVE_NOTE}` });
      return true;
    } catch (err) {
      if (err.status === 401) setNeedsLogin(true);
      else setMessage({ text: err.message, error: true });
      return false;
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    document.title = 'Portfolio admin';
    run(api.loadContent);
  }, [run]);

  const askToSignIn = useCallback(() => setNeedsLogin(true), []);

  const signedIn = () => {
    setNeedsLogin(false);
    // After an expired session, keep what was being edited.
    if (content) setMessage(tab === 'views' ? null : { text: 'Signed in again. Please save once more.' });
    else run(api.loadContent);
  };

  const signOut = async () => {
    await api.signOut().catch(() => {});
    window.location.reload();
  };

  const saveList = (items, success) =>
    run(() => api.saveContent({
      projects: content.projects,
      certifications: content.certifications,
      version: content.version,
      [tab]: items,
    }), success);

  if (!content && !needsLogin) {
    return <div className="admin"><p className="admin-loading">{message ? message.text : 'Loading…'}</p></div>;
  }

  const collection = collections[tab];
  const items = content?.[tab];

  const saveItem = async (buildItem) => {
    const saved = await run(async () => {
      const item = await buildItem();
      const next = editing.index === null
        ? [...items, item]
        : items.map((old, i) => (i === editing.index ? item : old));
      return api.saveContent({
        projects: content.projects,
        certifications: content.certifications,
        version: content.version,
        [tab]: next,
      });
    }, 'Saved.');
    if (saved) setEditing(null);
  };

  const move = (index, by) => {
    const next = [...items];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    saveList(next, 'Order saved.');
  };

  const openTab = (name) => {
    setTab(name);
    setEditing(null);
    setMessage(null);
  };

  return (
    <div className="admin">
      {needsLogin && <Login onSignedIn={signedIn} />}

      <div className="admin-page" hidden={needsLogin}>
        <header>
          <h1>Portfolio admin</h1>
          <div className="admin-row-buttons">
            <a className="admin-button" href="/" target="_blank" rel="noreferrer">View website</a>
            <button type="button" onClick={signOut}>Sign out</button>
          </div>
        </header>

        <nav aria-label="Sections">
          {[...Object.entries(collections).map(([name, c]) => [name, c.label]), ['resume', 'Resume'], ['views', 'Views']].map(([name, label]) => (
            <button key={name} type="button" aria-current={tab === name ? 'page' : undefined} onClick={() => openTab(name)}>
              {label}
            </button>
          ))}
        </nav>

        <div aria-live="polite">
          {busy && <p className="admin-message">Saving…</p>}
          {message && <p className={`admin-message ${message.error ? 'error' : ''}`}>{message.text}</p>}
        </div>

        {content && !needsLogin && tab === 'views' && <ViewsPanel onSignedOut={askToSignIn} />}

        {content && tab === 'resume' && (
          <ResumePanel
            resume={content.resume}
            busy={busy}
            onReplace={(file) => run(() => api.replaceResume(file), 'Resume replaced.')}
            onRemove={() => run(api.removeResume, 'Resume removed.')}
          />
        )}

        {content && collection && editing && (
          <ItemForm
            collection={collection}
            item={editing.index === null ? null : items[editing.index]}
            busy={busy}
            onSave={saveItem}
            onCancel={() => { setEditing(null); setMessage(null); }}
          />
        )}

        {content && collection && !editing && (
          <section>
            <button type="button" className="admin-primary" onClick={() => { setEditing({ index: null }); setMessage(null); }}>
              Add {collection.singular}
            </button>
            {collection.note && <p className="admin-note">{collection.note}</p>}
            {items.length === 0 && <p>Nothing here yet.</p>}
            {items.map((item, i) => (
              <div key={`${i}-${item[collection.titleField]}`} className="admin-row">
                <div className="admin-row-text">
                  <strong>{item[collection.titleField]}</strong>
                  <span>{item[collection.subtitleField]}</span>
                </div>
                <div className="admin-row-buttons">
                  <button type="button" aria-label={`Move ${item[collection.titleField]} up`} disabled={busy || i === 0} onClick={() => move(i, -1)}>↑</button>
                  <button type="button" aria-label={`Move ${item[collection.titleField]} down`} disabled={busy || i === items.length - 1} onClick={() => move(i, 1)}>↓</button>
                  <button type="button" disabled={busy} onClick={() => { setEditing({ index: i }); setMessage(null); }}>Edit</button>
                  <ConfirmButton label="Delete" question="Delete it?" disabled={busy}
                    onConfirm={() => saveList(items.filter((_, j) => j !== i), 'Deleted.')} />
                </div>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
