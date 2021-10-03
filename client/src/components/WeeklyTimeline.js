import React, { useState } from 'react';

const HOURS = Array.from({ length: 13 }, (_, i) => i + 7); // 7am to 7pm
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

function WeeklyTimeline({ bookings = [] }) {
  const [hoveredSlot, setHoveredSlot] = useState(null);

  const isBooked = (day, hour) => {
    return bookings.some((b) => {
      const bookingDay = new Date(b.date).getDay();
      const dayIndex = DAYS.indexOf(day);
      const bHour = parseInt(b.startTime.split(':')[0]);
      const endHour = bHour + Math.ceil(b.duration / 60);
      return bookingDay === dayIndex + 1 && hour >= bHour && hour < endHour;
    });
  };

  return (
    <div style={{ overflowX: 'auto', marginTop: 20 }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '60px repeat(5, 1fr)',
        gap: 2,
        minWidth: 600,
      }}>
        {/* Header */}
        <div />
        {DAYS.map((d) => (
          <div key={d} style={{
            textAlign: 'center', fontWeight: 600, fontSize: 13,
            padding: '8px 0', color: '#555',
          }}>
            {d}
          </div>
        ))}

        {/* Time slots */}
        {HOURS.map((hour) => (
          <React.Fragment key={hour}>
            <div style={{
              fontSize: 11, color: '#999', textAlign: 'right',
              paddingRight: 8, paddingTop: 4,
            }}>
              {hour}:00
            </div>
            {DAYS.map((day) => {
              const booked = isBooked(day, hour);
              const key = day + '-' + hour;
              return (
                <div
                  key={key}
                  onMouseEnter={() => setHoveredSlot(key)}
                  onMouseLeave={() => setHoveredSlot(null)}
                  style={{
                    background: booked ? '#e3f2fd' : hoveredSlot === key ? '#f0f0f0' : '#fafafa',
                    borderRadius: 6,
                    height: 32,
                    cursor: booked ? 'not-allowed' : 'pointer',
                    transition: 'background 0.1s',
                    border: booked ? '1px solid #90caf9' : '1px solid #eee',
                  }}
                />
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default WeeklyTimeline;
