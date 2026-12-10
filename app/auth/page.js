'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { saveAuthToken } from '../lib/auth.js';

const apiUrl = 'http://localhost:8001/api/auth';

export default function AuthPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function submit(event) {
    event.preventDefault();
    setMessage('');

    try {
      const action = isRegister ? 'register' : 'login';
      const response = await fetch(`${apiUrl}/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Request failed');
      }

      if (isRegister) {
        setIsRegister(false);
        setPassword('');
        setMessage('Account created. Please sign in.');
        return;
      }

      saveAuthToken(result.token);
      router.push('/events');
    } catch (error) {
      setMessage(error.message || 'Could not connect to the API.');
    }
  }

  return (
    <main>
      <h1>{isRegister ? 'Register' : 'Login'}</h1>

      <form onSubmit={submit}>
        <p>
          <label>
            Email
            <br />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
        </p>
        <p>
          <label>
            Password
            <br />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>
        </p>
        <button type="submit">{isRegister ? 'Register' : 'Login'}</button>
      </form>

      {message && <p role="status">{message}</p>}

      <p>
        <button type="button" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? 'Have an account? Login' : 'Need an account? Register'}
        </button>
      </p>
      <p><Link href="/events">Back to events</Link></p>
    </main>
  );
}
