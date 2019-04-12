const mongoose = require('mongoose');
const Asset = require('../models/Asset');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bokanu';

const ASSETS = [
  { name: 'Meeting Room A', type: 'room', icon: '🏢', capacity: 8, location: 'Floor 1' },
  { name: 'Meeting Room B', type: 'room', icon: '🏢', capacity: 4, location: 'Floor 1' },
  { name: 'Board Room', type: 'room', icon: '🏛️', capacity: 16, location: 'Floor 2' },
  { name: 'Phone Booth 1', type: 'room', icon: '📞', capacity: 1, location: 'Floor 1' },
  { name: 'Phone Booth 2', type: 'room', icon: '📞', capacity: 1, location: 'Floor 2' },
  { name: 'Hot Desk 1', type: 'desk', icon: '💺', capacity: 1, location: 'Open Area' },
  { name: 'Hot Desk 2', type: 'desk', icon: '💺', capacity: 1, location: 'Open Area' },
  { name: 'Hot Desk 3', type: 'desk', icon: '💺', capacity: 1, location: 'Open Area' },
  { name: 'Projector', type: 'equipment', icon: '📽️', location: 'Storage' },
  { name: 'Webcam Kit', type: 'equipment', icon: '📹', location: 'IT Room' },
  { name: 'Company Van', type: 'vehicle', icon: '🚐', capacity: 5, location: 'Garage' },
  { name: 'E-Bike', type: 'vehicle', icon: '🚲', capacity: 1, location: 'Bike Room' },
  { name: 'Parking Spot A1', type: 'parking', icon: '🅿️', capacity: 1, location: 'Basement' },
  { name: 'Parking Spot A2', type: 'parking', icon: '🅿️', capacity: 1, location: 'Basement' },
  { name: 'Parking Spot B1', type: 'parking', icon: '🅿️', capacity: 1, location: 'Ground' },
];

async function seed() {
  await mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
  });

  await Asset.deleteMany({});
  const created = await Asset.insertMany(ASSETS);
  console.log('Seeded ' + created.length + ' assets');

  await mongoose.disconnect();
}

seed().catch(console.error);
