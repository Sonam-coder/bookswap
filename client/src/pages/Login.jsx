import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const nav = useNavigate();
  const submit=async e=>{ e.preventDefault(); try{ const r=await api.post('/auth/login',{email,password}); localStorage.setItem('token', r.data.token); alert('Logged in'); nav('/'); }catch(err){ alert(err.response?.data?.error||err.message); } };
  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" /><br/>
      <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" type="password" /><br/>
      <button type="submit">Login</button>
    </form>
  );
}
