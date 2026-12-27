import { useState } from 'react';

// First click asks, second click confirms.
export default function ConfirmButton({ label, question, onConfirm, disabled }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return <button type="button" className="admin-danger" disabled={disabled} onClick={() => setAsking(true)}>{label}</button>;
  }
  return (
    <span className="admin-confirm" role="group" aria-label={question}>
      {question}
      <button type="button" className="admin-danger" disabled={disabled} onClick={() => { setAsking(false); onConfirm(); }}>Yes</button>
      <button type="button" onClick={() => setAsking(false)}>No</button>
    </span>
  );
}
