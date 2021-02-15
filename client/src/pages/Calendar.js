import React from 'react';

function Calendar() {
  return (
    <div>
      <h2 style={{ fontWeight: 700, fontSize: 26 }}>Calendar</h2>
      <p style={{ color: '#999', marginTop: 8 }}>
        Calendar view coming soon. Check back later!
      </p>
      <div style={{
        marginTop: 40,
        padding: 80,
        background: 'white',
        borderRadius: 14,
        textAlign: 'center',
        color: '#ccc',
        fontSize: 48,
      }}>
        📅
      </div>
    </div>
  );
}

export default Calendar;
