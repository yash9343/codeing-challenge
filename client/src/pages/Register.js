import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) return setError('Full name is required');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Enter a valid email');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);
      navigate('/login');
    } catch {
      setError('Server error, please try again');
    }
  };

  return (
    <main className="center">
      <form className="card" onSubmit={submit} noValidate>
        <h1>Register</h1>
        <label>Full Name
          <input name="fullName" placeholder="Enter your name" value={form.fullName} onChange={change} />
        </label>
        <label>Email Address
          <input name="email" type="email" placeholder="Enter your email" value={form.email} onChange={change} />
        </label>
        <label>Password
          <input name="password" type="password" placeholder="Enter your password" value={form.password} onChange={change} />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn">Register</button>
        <p className="foot">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </main>
  );
}