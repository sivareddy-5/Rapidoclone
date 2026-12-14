import React, { useState } from 'react';

export default function AuthForm({ title, action, onSubmit, children }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;

    setError('');
    setBusy(true);
    try {
      await onSubmit(Object.fromEntries(new FormData(event.currentTarget)));
    } catch (failure) {
      setError(failure.name === 'Error' ? failure.message : 'Unable to continue. Check that browser storage is available.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="panel auth-panel">
      <h1>{title}</h1>
      <form onSubmit={submit}>
        {children}
        {error && <p className="auth-error" role="alert">{error}</p>}
        <button className="primary" disabled={busy}>{busy ? 'Please wait…' : action}</button>
      </form>
    </section>
  );
}
