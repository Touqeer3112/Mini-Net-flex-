import React, { useState } from 'react';
import AuthForm from '../components/AuthForm';
import { login } from '../api/auth';

const Login = ({ setToken }) => {
  const [e, pass] = useState('');
  return (
    <AuthForm title="Login" onSubmit={async (ev) => {
      ev.preventDefault();
      try {
        const res = await login({ email: e, password: pass });
        localStorage.setItem('token', res.data.token);
        setToken(res.data.token);
      } catch (err) {
        alert('Login failed.');
      }
    }}>
      <input type="email" placeholder="Email" onChange={(ev) => pass(ev.target.value)} required />
      <input type="password" placeholder="Password" onChange={(ev) => pass(ev.target.value)} required />
    </AuthForm>
  );
};

export default Login;
