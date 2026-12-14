import React from 'react';
import AuthForm from '../components/AuthForm';

export default function LoginPage({ onLogin, registered }) {
  return (
    <AuthForm title="Log in" action="Log in" onSubmit={onLogin}>
      {registered && <p role="status">Account created. Log in to continue.</p>}
      <label className="field">
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="field">
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      <p>New to Ridewave? <a href="#register">Create an account</a></p>
    </AuthForm>
  );
}
