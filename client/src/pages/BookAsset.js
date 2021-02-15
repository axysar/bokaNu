import React, { useState, useEffect } from 'react';
import axios from 'axios';

function BookAsset({ match, history }) {
  const [asset, setAsset] = useState(null);
  const [name, setName] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('09:00');
  const [duration, setDuration] = useState(60);
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // TODO: fetch from API
    setAsset({ name: 'Meeting Room A', icon: '🏢', type: 'room' });
  }, [match.params.id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/bookings', {
        asset: match.params.id,
        bookedBy: name,
        date,
        startTime: time,
        duration: +duration,
        notes,
      });
      setSuccess(true);
    } catch (err) {
      alert(err.response?.data?.error || 'Booking failed');
    }
  };

  if (success) {
    return (
      <div className="form-card" style={{ textAlign: 'center', marginTop: 60 }}>
        <h2 style={{ color: '#2e7d32', marginBottom: 12 }}>✅ Booked!</h2>
        <p style={{ color: '#666' }}>
          Your booking for <strong>{asset?.name}</strong> on{' '}
          <strong>{date}</strong> at <strong>{time}</strong> is confirmed.
        </p>
        <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => history.push('/')}>
          Back to Assets
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ fontWeight: 700, fontSize: 24 }}>
        {asset?.icon} Book: {asset?.name}
      </h2>

      <form onSubmit={handleSubmit} className="form-card" style={{ marginTop: 20 }}>
        <div className="form-group">
          <label>Your Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. Johan" />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div className="form-group">
            <label>Start Time</label>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Duration</label>
            <select value={duration} onChange={(e) => setDuration(e.target.value)}>
              <option value={30}>30 min</option>
              <option value={60}>1 hour</option>
              <option value={120}>2 hours</option>
              <option value={240}>Half day</option>
              <option value={480}>Full day</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Notes (optional)</label>
          <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="e.g. need whiteboard markers" />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default BookAsset;
