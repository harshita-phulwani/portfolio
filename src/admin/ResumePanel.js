import { useState } from 'react';
import { RESUME_URL } from '../content';
import ConfirmButton from './ConfirmButton';

export default function ResumePanel({ resume, busy, onReplace, onRemove }) {
  const [file, setFile] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (await onReplace(file)) {
      setFile(null);
      form.reset();
    }
  };

  return (
    <section>
      <div className="admin-row">
        <div className="admin-row-text">
          <strong>{resume ? resume.name : 'No resume uploaded yet'}</strong>
          <span>
            {resume
              ? `Uploaded ${new Date(resume.uploadedAt).toLocaleString()} · ${Math.max(1, Math.round(resume.size / 1024))} KB`
              : 'The website is using your Google Drive link.'}
          </span>
        </div>
        {resume && (
          <div className="admin-row-buttons">
            <a className="admin-button" href={`${RESUME_URL}?v=${encodeURIComponent(resume.uploadedAt)}`} target="_blank" rel="noreferrer">View</a>
            <ConfirmButton label="Remove" question="Go back to the Drive link?" disabled={busy} onConfirm={onRemove} />
          </div>
        )}
      </div>
      <form className="admin-form" onSubmit={submit}>
        <h2>{resume ? 'Replace resume' : 'Upload resume'}</h2>
        <div className="admin-field">
          <label htmlFor="resume-file">PDF file</label>
          <input id="resume-file" type="file" accept=".pdf" required onChange={(e) => setFile(e.target.files[0] || null)} />
          <small>Up to 4 MB. It replaces the resume on the website, and the link stays the same.</small>
        </div>
        <div className="admin-actions">
          <button type="submit" className="admin-primary" disabled={busy || !file}>{busy ? 'Uploading…' : 'Upload'}</button>
        </div>
      </form>
    </section>
  );
}
