export function Field({ label, name, idPrefix = 'field', multiline = false, ...input }) {
  const id = `${idPrefix}-${name}`
  return (
    <div className={multiline ? 'field full' : 'field'}>
      <label htmlFor={id}>{label}</label>
      {multiline ? <textarea id={id} name={name} rows={5} {...input} /> : <input id={id} name={name} {...input} />}
    </div>
  )
}

export function SubmitRow({ label, sending, status }) {
  return (
    <div className="field full">
      <div className="hidden-field" aria-hidden="true">
        <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="button primary large" disabled={sending}>{sending ? 'Sending' : label}</button>
      <p role="status" className={status.error ? 'status error' : 'status'}>{status.text}</p>
    </div>
  )
}

export function Search({ label, value, onChange }) {
  return (
    <Field label={label} name="search" type="search" autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
  )
}

export function Filters({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="filters">
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === value} onClick={() => onChange(option)}>{option}</button>
      ))}
    </div>
  )
}

export const matches = (query, ...values) => values.join(' ').toLowerCase().includes(query.trim().toLowerCase())
