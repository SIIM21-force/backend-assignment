"use client";

import { useState } from 'react';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res && res.token) {
        localStorage.setItem('jwt_token', res.token);
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <div className="header">
          <div>
            <h1 className="title">Sign In</h1>
            <p className="subtitle">Welcome back to Laptop Store Tasks</p>
          </div>
        </div>
        
        <form onSubmit={handleLogin}>
          {error && <p className="error-msg" style={{marginBottom: '1rem'}}>{error}</p>}
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{width: '100%', marginTop: '1rem'}}>
            Sign In
          </button>
        </form>
        
        <p style={{marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem'}}>
          Don't have an account? <Link href="/register" style={{color: 'var(--primary)', textDecoration: 'none'}}>Register</Link>
        </p>
      </div>
    </div>
  );
}
