/**
 * Smoke checks for booking overlap + date helpers.
 * Run: node scripts/smoke.mjs
 */

function timeToMinutes(time) {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + (m || 0);
}

function rangesOverlap(aStart, aDuration, bStart, bDuration) {
  return aStart < bStart + bDuration && bStart < aStart + aDuration;
}

function findConflicts(bookings, assetId, date, startTime, duration) {
  const start = timeToMinutes(startTime);
  return bookings.filter(
    (b) =>
      b.assetId === assetId &&
      b.date === date &&
      rangesOverlap(start, duration, timeToMinutes(b.startTime), b.duration)
  );
}

function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDaysISO(baseISO, days) {
  const d = new Date(baseISO + 'T12:00:00');
  d.setDate(d.getDate() + days);
  return toISODate(d);
}

function toCsv(rows) {
  return rows
    .map((row) =>
      row
        .map((cell) => {
          const v = String(cell).replace(/"/g, '""');
          return /[",\n]/.test(v) ? `"${v}"` : v;
        })
        .join(',')
    )
    .join('\n');
}

const today = toISODate(new Date());
const bookings = [
  { id: '1', assetId: '1', date: today, startTime: '09:00', duration: 60 },
  { id: '2', assetId: '1', date: today, startTime: '11:00', duration: 30 },
];

const csv = toCsv([
  ['id', 'name'],
  ['1', 'Room, A'],
]);

const cases = [
  ['overlap mid-slot', findConflicts(bookings, '1', today, '09:30', 30).length === 1],
  ['adjacent ok', findConflicts(bookings, '1', today, '10:00', 60).length === 0],
  ['other asset ok', findConflicts(bookings, '2', today, '09:00', 60).length === 0],
  ['other day ok', findConflicts(bookings, '1', addDaysISO(today, 1), '09:00', 60).length === 0],
  ['seed relative', addDaysISO(today, 1) > today],
  ['csv escapes commas', csv.includes('"Room, A"')],
];

let failed = 0;
for (const [name, ok] of cases) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed += 1;
}

if (failed) {
  console.error(`\n${failed} smoke check(s) failed`);
  process.exit(1);
}
console.log('\nAll smoke checks passed');
