import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/bookings')
      .then((res) => { setBookings(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await axios.delete('/api/bookings/' + id);
      setBookings(bookings.filter((b) => b._id !== id));
    } catch (err) {
      alert('Failed to cancel');
    }
  };

  if (loading) return <p style={{ color: '#999' }}>Loading...</p>;

  return (
    <div>
      <h2 style={{ fontWeight: 700, fontSize: 26 }}>Recent Bookings</h2>
      <p style={{ color: '#999', fontSize: 14, marginTop: 4 }}>
        All bookings across every asset.
      </p>

      {bookings.length === 0 ? (
        <p style={{ marginTop: 20, color: '#bbb' }}>No bookings yet.</p>
      ) : (
        <div style={{ marginTop: 20 }}>
          {bookings.map((b) => (
            <div key={b._id} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              background: 'white', borderRadius: 12, padding: '16px 20px',
              marginBottom: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
            }}>
              <div>
                <strong style={{ fontSize: 15 }}>
                  {b.asset?.icon} {b.asset?.name || 'Unknown Asset'}
                </strong>
                <div style={{ fontSize: 13, color: '#666', marginTop: 4 }}>
                  {b.bookedBy} · {new Date(b.date).toLocaleDateString()} · {b.startTime} ({b.duration}min)
                </div>
              </div>
              <button
                onClick={() => handleCancel(b._id)}
                style={{
                  background: '#ff4444', color: 'white', border: 'none',
                  padding: '6px 16px', borderRadius: 8, cursor: 'pointer',
                  fontWeight: 600, fontSize: 12,
                }}
              >
                Cancel
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookings;
