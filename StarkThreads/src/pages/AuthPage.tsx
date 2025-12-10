import { useState } from 'react';

const AuthPage = () => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  return (
    <div className="page page--auth">
      <div className="auth-card">
        <div className="auth-card__tabs">
          <button className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>
            Login
          </button>
          <button className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>
            Signup
          </button>
        </div>

        {mode === 'login' ? (
          <form className="auth-form">
            <input placeholder="Email / Phone" />
            <input type="password" placeholder="Password" />
            <button className="btn" type="submit">
              Login
            </button>
            <button className="btn btn--ghost" type="button">
              Login with Google
            </button>
          </form>
        ) : (
          <form className="auth-form">
            <input placeholder="Full Name" />
            <input placeholder="Email" />
            <input placeholder="Phone" />
            <input type="password" placeholder="Create Password" />
            <button className="btn" type="submit">
              Create Account
            </button>
          </form>
        )}

        <p className="muted">Track orders, manage addresses, wishlist products.</p>
      </div>
    </div>
  );
};

export default AuthPage;

