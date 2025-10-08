import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function PostBook(){
  const [title,setTitle]=useState(''); const [author,setAuthor]=useState(''); const [condition,setCondition]=useState('Good');
  const nav = useNavigate();
  const submit = async e => {
    e.preventDefault();
    try {
      await api.post('/books', { title, author, condition });
      alert('Book posted');
      nav('/');
    } catch (err) { alert(err.response?.data?.error||err.message); }
  };
  return (
    <form onSubmit={submit}>
      <h2>Post Book</h2>
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" /><br/>
      <input value={author} onChange={e=>setAuthor(e.target.value)} placeholder="Author" /><br/>
      <select value={condition} onChange={e=>setCondition(e.target.value)}>
        <option>New</option><option>Like New</option><option>Good</option><option>Fair</option><option>Poor</option>
      </select><br/>
      <button type="submit">Post</button>
    </form>
  );
}
