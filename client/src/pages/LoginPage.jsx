import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted,setSubmitted] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="login-page">
      <img
        src="/images/Header.jpg"
        alt="CookShelf recipes"
        className="login-bg-img"
        aria-hidden="true"
      />
      <div className="login-bg-overlay" aria-hidden="true" />
      <div className="login-frame">
        <div className="login-glass-card">
          <div className="login-brand">
            <span>CookShelf</span>
          </div>
          {submitted ?(
            <div className="login-success">
                <h2>Welcome back!</h2>
                <p>You have successfully logged in as <strong>{email}</strong>
                </p>
           <Link to="/" className="login-btn login-btn--link">
 Explore Recipes
 </Link>
 </div>
 ) : (
 <>
 <h1>Welcome Back</h1>
 <p className="login-sub">Your favorite recipes are waiting for you.</p>
 
 <form onSubmit={handleSubmit} className="login-form">
 {error && (
 <p className="login-error" role="alert">
 {error}
 </p>
 )}
 
 <div className="login-field">
 <label htmlFor="login-email">Email Address</label>
 <input
 id="login-email"
 type="email"
 placeholder="Enter your email"
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 autoComplete="email"
 required
 />
 </div>
 
 <div className="login-field">
 <label htmlFor="login-password">Password</label>
 <input
 id="login-password"
 type="password"
 placeholder="Enter your password"
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 autoComplete="current-password"
 required
 />
 </div>
 
 <button type="submit" className="login-btn" disabled={loading}>
 {loading ? 'Logging in...' : 'Log In'}
 </button>
 </form>
 
 <p className="login-switch">
 Don't have an account? <Link to="/register">Register here</Link>
 </p>
 </>
 )}
 </div>
 </div>
 </section>
 );
}
 
export default LoginPage;