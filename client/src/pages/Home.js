import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

export default function Home(){
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(()=>{
    if (user) navigate('/check');
    else navigate('/login');
  }, [user, navigate]);

  // redirect handled by effect
  return (
    <div className="col-md-6 offset-md-3">
      <h2>Welcome to Symptom Checker</h2>
      <p>Please <Link to="/login">Login</Link> or <Link to="/register">Register</Link> to continue.</p>
      <p className="text-muted">After login you'll be redirected to the Symptom Check page.</p>
    </div>
  );
}
