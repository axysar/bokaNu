import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const TYPES = ['all', 'room', 'desk', 'equipment', 'vehicle', 'parking'];

function Home() {
  const [assets, setAssets] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const url = filter === 'all' ? '/api/assets' : '/api/assets?type=' + filter;
    axios.get(url).then((res) => setAssets(res.data)).catch(console.error);
  }, [filter]);

  return (
    <div>
      <h2 style={{ fontWeight: 700, fontSize: 26 }}>All Assets</h2>
      <p style={{ color: '#999', fontSize: 14, marginTop: 4 }}>
        Pick something to book. No login needed.
      </p>

      <div className="filter-bar">
        {TYPES.map((t) => (
          <button
            key={t}
            className={'filter-btn' + (filter === t ? ' active' : '')}
            onClick={() => setFilter(t)}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="asset-grid">
        {assets.map((a) => (
          <Link to={'/book/' + a._id} key={a._id} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="asset-card">
              <div className="icon">{a.icon}</div>
              <h3>{a.name}</h3>
              <div className="meta">
                {a.location && <span>{a.location}</span>}
                {a.capacity && <span> · Cap: {a.capacity}</span>}
              </div>
              <span className={'type-badge ' + a.type}>{a.type}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
