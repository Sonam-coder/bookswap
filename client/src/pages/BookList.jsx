import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function BookList(){
  const [books,setBooks]=useState([]);
  useEffect(()=>{ api.get('/books').then(r=>setBooks(r.data)).catch(()=>{}); },[]);
  return (
    <div>
      <h2>Books</h2>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }}>
        {books.map(b=>(
          <div key={b._id} style={{ border:'1px solid #ccc', padding:10 }}>
            <h3>{b.title}</h3>
            <p><b>Author:</b> {b.author}</p>
            <p><b>Owner:</b> {b.owner?.name}</p>
            <p><b>Condition:</b> {b.condition}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
