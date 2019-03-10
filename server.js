const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// routes
app.get('/', (req, res) => {
  const assets = [
    { id: 1, name: 'Meeting Room A', type: 'room', capacity: 8, icon: '🏢' },
    { id: 2, name: 'Meeting Room B', type: 'room', capacity: 4, icon: '🏢' },
    { id: 3, name: 'Projector', type: 'equipment', capacity: null, icon: '📽️' },
    { id: 4, name: 'Parking Spot #1', type: 'parking', capacity: 1, icon: '🅿️' },
    { id: 5, name: 'Parking Spot #2', type: 'parking', capacity: 1, icon: '🅿️' },
    { id: 6, name: 'Company Van', type: 'vehicle', capacity: 5, icon: '🚐' },
  ];

  res.render('index', { assets });
});

app.get('/book/:id', (req, res) => {
  // hardcoded for now
  const asset = {
    id: req.params.id,
    name: 'Meeting Room A',
    type: 'room',
    icon: '🏢',
  };
  res.render('book', { asset });
});

app.post('/book/:id', (req, res) => {
  console.log('Booking:', req.body);
  res.render('confirmation', {
    asset: req.body.assetName,
    bookedBy: req.body.name,
    date: req.body.date,
    time: req.body.time,
  });
});

app.listen(PORT, () => {
  console.log('bokaNu running on http://localhost:' + PORT);
});
