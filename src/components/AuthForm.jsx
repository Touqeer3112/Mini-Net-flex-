import React from 'react';
import { motion } from 'framer-motion';

const AuthForm = ({ title, onSubmit, children }) => (
  <motion.div
    className="auth-form"
    initial={{ opacity: 0, y: -50 }}
    animate={{ opacity: 1, y: 0 }}
  >
    <h2>{title}</h2>
    <form onSubmit={onSubmit}>
      {children}
      <button type="submit">{title}</button>
    </form>
  </motion.div>
);

export default AuthForm;
