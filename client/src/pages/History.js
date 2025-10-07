import React, { useEffect, useState } from 'react';
import axios from 'axios';

function History(){
  const [history, setHistory] = useState([]);
  const [msg, setMsg] = useState('');

  useEffect(()=>{
    async function load(){
      try{
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/user/history', { headers: { Authorization: `Bearer ${token}` } });
        setHistory(res.data.history || []);
      }catch(err){
        setMsg(err.response?.data?.message || 'Error loading history');
      }
    }
    load();
  }, []);

  return (
    <div>
      <h3>Health History</h3>
      {msg && <div className="alert alert-danger">{msg}</div>}
      {history.length === 0 && <div className="alert alert-info">No history yet.</div>}
      <ul className="list-group">
        {history.map((h, idx) => (
          <li key={idx} className="list-group-item">
            <strong>{h.symptom}</strong> - {new Date(h.checkedAt).toLocaleString()}
            <div>
              {h.result?.message ? (
                <em>{h.result.message}</em>
              ) : (
                <span>Doctor required: {h.result?.doctorRequired ? 'Yes' : 'No'}</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default History;