import React, { useState } from 'react';
import AuthForm from '../components/AuthForm';
import { signup } from '../api/auth';

const Signup = ({ setToken }) => {
  const [e, pass] = useState('');
  return (
    <AuthForm title="Sign Up" onSubmit={async (ev) => {
      ev.preventDefault();
      try {
        const res = await signup({ email: e, password: pass });
        localStorage.setItem('token', res.data.token);
        setToken(res.data.token);
      } catch {
        alert('Signup failed.');
      }
    }}>
      <input type="email" placeholder="Email" onChange={(ev) => pass(ev.target.value)} required />
      <input type="password" placeholder="Password" onChange={(ev) => pass(ev.target.value)} required />
    </AuthForm>
  );
};

export default Signup;
