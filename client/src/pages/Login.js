import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return setError('Email and password are required');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);
      localStorage.setItem('user', JSON.stringify(data));
      navigate('/');
    } catch {
      setError('Server error, please try again');
    }
  };

  return (
    <main className="center">
      <form className="card" onSubmit={submit} noValidate>
        <h1>Login</h1>
        <label>Email Address
          <input name="email" type="email" placeholder="Enter your email" value={form.email} onChange={change} />
        </label>
        <label>Password
          <input name="password" type="password" placeholder="Enter your password" value={form.password} onChange={change} />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn">Login</button>
        <p className="foot"><Link to="/signup">If not registered, please Register!</Link></p>
      </form>
    </main>
  );
}