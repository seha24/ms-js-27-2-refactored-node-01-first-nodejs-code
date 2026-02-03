const express = require('express');
const mongodb = require('mongodb');
const ObjectId = mongodb.ObjectId;

const router = express.Router();

router.get('/', (req, res, next) => {
  res.setHeader('Content-type', 'text/html');
  res.send('<h1>Welcome to the Location API</h1>');
});

router.post('/add-location', async (req, res, next) => {
  // Get the client we set up in app.js
  const client = req.app.locals.dbClient;
  const db = client.db('locations');

  try {
    const result = await db.collection('user-locations').insertOne({
      address: req.body.address,
      coords: { lat: req.body.lat, lng: req.body.lng },
    });

    res.json({
      message: 'Stored location!',
      locId: result.insertedId,
    });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

router.get('/location/:lid', async (req, res, next) => {
  const client = req.app.locals.dbClient;
  const db = client.db('locations');

  try {
    const doc = await db.collection('user-locations').findOne({
      _id: new ObjectId(req.params.lid),
    });

    if (!doc) {
      return res.status(404).json({ message: 'Location not found!' });
    }

    res.json({
      address: doc.address,
      coordinates: doc.coords,
    });
  } catch (error) {
    res.status(500).json({ message: 'Invalid ID format' });
  }
});

module.exports = router;
