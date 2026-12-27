import { useState } from 'react';
import { uploadCertificate } from './api';

const toInput = (field, value) => {
  if (field.type === 'tags') return (value || []).join(', ');
  if (field.type === 'choices') return value || [];
  if (field.type === 'checkbox') return Boolean(value);
  return value ?? field.initial ?? '';
};

const fromInput = (field, value) =>
  field.type === 'tags' ? value.split(',').map((t) => t.trim()).filter(Boolean) : value;

function Input({ field, value, onChange, chosenFile, onChooseFile }) {
  const id = `field-${field.name}`;
  const common = { id, value, required: field.required, onChange: (e) => onChange(e.target.value) };

  switch (field.type) {
    case 'textarea':
      return <textarea {...common} rows={5} />;
    case 'select':
      return (
        <select {...common}>
          {field.options.map(([option, label]) => <option key={option} value={option}>{label}</option>)}
        </select>
      );
    case 'choices':
      return (
        <div className="admin-choices" role="group" aria-label={field.label}>
          {field.options.map((option) => (
            <label key={option}>
              <input type="checkbox" checked={value.includes(option)}
                onChange={(e) => onChange(e.target.checked ? [...value, option] : value.filter((v) => v !== option))} />
              {option}
            </label>
          ))}
        </div>
      );
    case 'checkbox':
      return <input id={id} type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />;
    case 'file':
      return (
        <>
          <input id={id} type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" onChange={(e) => onChooseFile(e.target.files[0] || null)} />
          {value && !chosenFile && (
            <div className="admin-current-file">
              <a href={value} target="_blank" rel="noreferrer">View current file</a>
              <button type="button" className="admin-link" onClick={() => onChange('')}>Remove file</button>
            </div>
          )}
        </>
      );
    default:
      return <input {...common} type={field.type === 'url' ? 'url' : 'text'} />;
  }
}

export default function ItemForm({ collection, item, busy, onSave, onCancel }) {
  const { fields, singular } = collection;
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => [f.name, toInput(f, item?.[f.name])])));
  const [file, setFile] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    onSave(async () => {
      const result = Object.fromEntries(fields.map((f) => [f.name, fromInput(f, values[f.name])]));
      if (file) {
        result.file = (await uploadCertificate(file)).url;
        // If the save itself fails, a retry reuses this upload.
        setValues((v) => ({ ...v, file: result.file }));
        setFile(null);
      }
      return result;
    });
  };

  return (
    <form className="admin-form" onSubmit={submit}>
      <h2>{item ? 'Edit' : 'Add'} {singular}</h2>
      {fields.map((field) => (
        <div key={field.name} className={`admin-field ${field.type === 'checkbox' ? 'inline' : ''}`}>
          <label htmlFor={`field-${field.name}`}>{field.label}{field.required && ' *'}</label>
          <Input
            field={field}
            value={values[field.name]}
            onChange={(value) => setValues((v) => ({ ...v, [field.name]: value }))}
            chosenFile={file}
            onChooseFile={setFile}
          />
          {field.hint && <small>{field.hint}</small>}
        </div>
      ))}
      <div className="admin-actions">
        <button type="submit" className="admin-primary" disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
        <button type="button" onClick={onCancel} disabled={busy}>Cancel</button>
      </div>
    </form>
  );
}
