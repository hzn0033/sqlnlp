import React, { useState } from 'react';
import axios from 'axios';
import { Bot, Sparkles, Database, BarChart3, ChevronRight, Lock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './index.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (credentials.username && credentials.password) {
      setIsLoggedIn(true);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8081/api/analytics/query', 
        { query },
        { 
          auth: { 
            username: credentials.username, 
            password: credentials.password 
          }
        }
      );
      setResult(response.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      if (error.response && error.response.status === 401) {
        alert('Unauthorized. Please check your credentials.');
        setIsLoggedIn(false);
      } else {
        alert('Failed to execute query. Make sure backend is running on 8081.');
      }
    } finally {
      setLoading(false);
    }
  };

  const sampleQueries = [
    "Show me monthly revenue for 2023",
    "How many users do we have by region?"
  ];

  if (!isLoggedIn) {
    return (
      <div className="dashboard" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="sql-card" style={{ maxWidth: '400px', width: '100%', textAlign: 'center', padding: '2rem' }}>
          <Bot size={48} color="#3b82f6" style={{ margin: '0 auto 1rem' }} />
          <h2>AI Analytics Login</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Enter credentials to access the platform</p>
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input 
              type="text" 
              placeholder="Username (e.g. admin)" 
              value={credentials.username}
              onChange={e => setCredentials({...credentials, username: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
            <input 
              type="password" 
              placeholder="Password (e.g. admin123)" 
              value={credentials.password}
              onChange={e => setCredentials({...credentials, password: e.target.value})}
              style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border)' }}
            />
            <button type="submit" style={{ padding: '0.75rem', borderRadius: '0.5rem', backgroundColor: 'var(--primary)', color: 'white', border: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
              <Lock size={16} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Bot size={32} color="#3b82f6" />
          <h1>AI Data Analytics Platform</h1>
        </div>
        <button 
          onClick={() => setIsLoggedIn(false)}
          style={{ background: 'transparent', border: '1px solid var(--border)', padding: '0.5rem 1rem', borderRadius: '0.5rem', cursor: 'pointer' }}
        >
          Logout ({credentials.username})
        </button>
      </div>

      <div className="query-container">
        <h2><Sparkles size={20} color="#3b82f6" /> Ask your data anything</h2>
        <form onSubmit={handleSearch} className="search-box">
          <input
            type="text"
            placeholder="e.g., Show me monthly revenue for 2023..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Generating...' : 'Analyze'}
          </button>
        </form>
        
        <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Try:</span>
          {sampleQueries.map((q, i) => (
            <span 
              key={i} 
              style={{ fontSize: '0.875rem', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              onClick={() => setQuery(q)}
            >
              {q} <ChevronRight size={14} />
            </span>
          ))}
        </div>
      </div>

      {result ? (
        <div className="results-area">
          <div className="sql-card">
            <h3><Database size={18} /> Generated SQL</h3>
            <pre className="sql-code">
              <code>{result.sql}</code>
            </pre>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
              The AI translated your natural language into this query.
            </p>
          </div>

          <div className="chart-card">
            <h3><BarChart3 size={18} /> Real-time Visualization</h3>
            <div style={{ height: '300px', width: '100%', marginTop: '1rem' }}>
              <ResponsiveContainer>
                <BarChart data={result.data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    cursor={{fill: '#f1f5f9'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'}}
                  />
                  <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <BarChart3 size={48} color="#cbd5e1" style={{ marginBottom: '1rem' }} />
          <h3>No data yet</h3>
          <p>Ask a question above to generate an instant dashboard.</p>
        </div>
      )}
    </div>
  );
}

export default App;
