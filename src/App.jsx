import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import RiderPages from './pages/RiderPages';
import { getSessionUser, registerAccount, signIn, signOut } from './accounts';

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash);
  const [user, setUser] = useState(getSessionUser);
  const [registered, setRegistered] = useState(false);
  const page = user
    ? (route === '#trips' ? 'trips' : 'booking')
    : (route === '#register' ? 'register' : 'login');

  useEffect(() => {
    function updateRoute() {
      setRoute(window.location.hash);
      window.scrollTo(0, 0);
    }

    window.addEventListener('hashchange', updateRoute);
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  function navigate(pageName) {
    const hash = '#' + pageName;
    window.location.hash = hash;
    setRoute(hash);
  }

  async function handleRegister(details) {
    await registerAccount(details);
    setRegistered(true);
    navigate('login');
  }

  async function handleLogin({ email, password }) {
    const account = await signIn(email, password);
    setRegistered(false);
    setUser(account);
    navigate(route === '#trips' ? 'trips' : 'booking');
  }

  function handleLogout() {
    signOut();
    setUser(null);
    navigate('login');
  }

  return (
    <>
      <Header page={page} user={user} onLogout={handleLogout} />
      <main className="container">
        {user && <RiderPages key={user.id} userId={user.id} page={page} />}
        {page === 'login' && <LoginPage onLogin={handleLogin} registered={registered} />}
        {page === 'register' && <RegisterPage onRegister={handleRegister} />}
      </main>
    </>
  );
}
