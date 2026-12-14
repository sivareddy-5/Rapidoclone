import React from 'react';

export default function Header({ page, user, onLogout }) {
  return (
    <header className="site-header">
      <div className="container header-content">
        <a className="brand" href={user ? '#booking' : '#login'}><span aria-hidden="true">↗</span> Ridewave</a>
        <nav aria-label="Main navigation">
          {user ? (
            <>
              <a href="#booking" aria-current={page === 'booking' ? 'page' : undefined}>Book a ride</a>
              <a href="#trips" aria-current={page === 'trips' ? 'page' : undefined}>My rides</a>
              <button className="logout" onClick={onLogout}>Log out</button>
            </>
          ) : (
            <>
              <a href="#login" aria-current={page === 'login' ? 'page' : undefined}>Log in</a>
              <a href="#register" aria-current={page === 'register' ? 'page' : undefined}>Register</a>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
