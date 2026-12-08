import { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDirectory = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://typicode.com');
        if (!res.ok) throw new Error('Failed to fetch team directory from API');
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDirectory();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase()) ||
      user.company.name.toLowerCase().includes(search.toLowerCase())
  );

  const getInitials = (name) =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="wrapper">
      <div className="top-bar">
        <div>
          <h1>Enterprise Client & Team Directory</h1>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
            Live REST API integration with real-time search filtering
          </p>
        </div>
        <input
          type="text"
          className="search-box"
          placeholder="Search by name, email, or company..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <div className="status-box">Loading directory from REST API...</div>}
      {error && <div className="status-box" style={{ color: '#dc2626' }}>Error: {error}</div>}

      {!loading && !error && (
        <div className="grid">
          {filteredUsers.map((user) => (
            <div key={user.id} className="user-card">
              <div className="user-header">
                <div className="avatar">{getInitials(user.name)}</div>
                <div>
                  <h3 style={{ fontSize: '1.05rem' }}>{user.name}</h3>
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>@{user.username}</span>
                </div>
              </div>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>City:</strong> {user.address.city}</p>
              <p><strong>Website:</strong> {user.website}</p>
              <span className="company-badge">{user.company.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
