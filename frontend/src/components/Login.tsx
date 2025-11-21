import { useState, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { userLoginAPI, userRegisterAPI } from '../api';
import { PADDING_VERT, Space } from './Space';

export function Login() {
  const { setToken } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('demo@ablecredit.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (mode === 'register') {
        await userRegisterAPI(email, password);
        setMessage('Registration successful. You can log in now.');
        setMode('login');
      } else {
        const token = await userLoginAPI(email, password);
        setToken(token);
      }
    } catch (err) {
      console.error('Authentication error:', err?.response ?? err);
      setMessage(err?.response?.data?.message ?? 'Error');
    } finally {
      setLoading(false);
    }
  }

  function toggleMode() {
    setMessage(null);
    setMode(mode === 'login' ? 'register' : 'login');
  }

  return (
    <div className="card" style={{ width: 360, textAlign: 'center' }}>
      <h3>{mode === 'login' ? 'Sign In' : 'Create Account'}</h3>

      <Space height={PADDING_VERT} />

      <form onSubmit={handleSubmit} className="form">
        {/* email */}
        <input
          className="input__text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          required
        />

        {/* password */}
        <input
          className="input__text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          required
        />

        {/* login button */}
        <button className="button_primary" type="submit" disabled={loading}>
          {loading ? 'Please wait…' : mode === 'login' ? 'Log In' : 'Register'}
        </button>
      </form>

      {/* message */}
      {message && (
        <p className="error" style={{ marginTop: PADDING_VERT }}>
          {message}
        </p>
      )}

      {/* create account button */}
      <button className="" onClick={() => toggleMode()} style={{ marginTop: PADDING_VERT }}>
        {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Log in'}
      </button>
    </div>
  );
}
