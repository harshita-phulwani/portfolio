import { useEffect, useRef, useState } from 'react';

const WELCOME = {
  role: 'assistant',
  text: 'Hi! I’m Harshita’s AI assistant. Ask me about her experience, skills, projects or certifications.',
};
const SUGGESTIONS = ['Who is Harshita?', 'What AI projects has she built?', 'Does she know Azure?', 'Where has she worked?'];

// On touchscreens, focusing the text box would open the keyboard over the answer.
const hasKeyboard = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

async function ask(question, history) {
  let res;
  try {
    res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, history }),
    });
  } catch {
    throw new Error('I couldn’t connect. Please check your internet and try again.');
  }
  if (res.status === 429) throw new Error('That’s a lot of questions at once. Please try again in a minute.');
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.answer) throw new Error(body?.error || 'Something went wrong. Please try again.');
  return body;
}

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const logRef = useRef(null);
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const openerRef = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) (hasKeyboard() ? inputRef : panelRef).current?.focus();
    else if (wasOpen.current) openerRef.current?.focus();
    wasOpen.current = open;
    if (!open) return undefined;
    const closeOnEscape = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages, busy, open]);

  const send = async (text) => {
    const question = text.trim();
    if (!question || busy) return;
    const history = messages.filter((m) => m !== WELCOME && !m.failed).slice(-4).map(({ role, text: t }) => ({ role, text: t }));
    setMessages((all) => [...all, { role: 'user', text: question }]);
    setInput('');
    setBusy(true);
    if (hasKeyboard()) inputRef.current?.focus();
    let reply;
    try {
      const { answer, sources } = await ask(question, history);
      reply = { role: 'assistant', text: answer, sources };
    } catch (error) {
      reply = { role: 'assistant', text: error.message, failed: true };
    }
    setMessages((all) => [...all, reply]);
    setBusy(false);
  };

  if (!open) {
    return (
      <div className="chat">
        <button ref={openerRef} className="chat-open" aria-label="Ask about Harshita" onClick={() => setOpen(true)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z" /><path d="M9 12h.01M13 12h.01M17 12h.01" />
          </svg>
          <span>Ask about me</span>
        </button>
      </div>
    );
  }

  return (
    <div className="chat">
      <section ref={panelRef} className="chat-panel" role="dialog" aria-label="Ask about Harshita" tabIndex={-1}>
        <div className="chat-header">
          <div>
            <h2>Ask about Harshita</h2>
            <p>AI assistant, answers from her resume and projects</p>
          </div>
          <button aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
        </div>

        <div className="chat-log" ref={logRef} role="log" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`chat-message ${m.role}`}>
              {m.text}
              {m.sources?.length > 0 && (
                <div className="chat-chips" style={{ marginTop: 10 }}>
                  {m.sources.map((s) => (s.href.startsWith('#')
                    ? <a key={s.label} href={s.href} onClick={() => setOpen(false)}>{s.label}</a>
                    : <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>))}
                </div>
              )}
            </div>
          ))}
          {messages.length === 1 && (
            <div className="chat-chips">
              {SUGGESTIONS.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}
            </div>
          )}
          {busy && <div className="chat-message assistant waiting">Thinking…</div>}
        </div>

        <form className="chat-form" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} maxLength={400}
            placeholder="Type a question" aria-label="Your question" autoComplete="off" />
          <button type="submit" aria-label="Send" disabled={busy || !input.trim()}>➤</button>
        </form>
        <p className="chat-note">Answers can be wrong. Questions may be processed by an AI service (Groq), so please don’t share personal details.</p>
      </section>
    </div>
  );
}
