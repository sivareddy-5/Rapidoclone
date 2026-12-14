import React from 'react';
import AuthForm from '../components/AuthForm';

export default function RegisterPage({ onRegister }) {
  function register(details) {
    if (details.password !== details.confirmPassword) {
      throw new Error('The passwords do not match.');
    }
    return onRegister(details);
  }

  return (
    <AuthForm title="Create an account" action="Register" onSubmit={register}>
      <label className="field">
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label className="field">
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label className="field">
        Password
        <input name="password" type="password" autoComplete="new-password" minLength={8} required />
        <small>Use at least 8 characters.</small>
      </label>
      <label className="field">
        Confirm password
        <input name="confirmPassword" type="password" autoComplete="new-password" required />
      </label>
      <p>Already registered? <a href="#login">Log in</a></p>
    </AuthForm>
  );
}
