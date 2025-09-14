// routes/maps.js
const express = require('express');
const axios = require('axios');

const router = express.Router();


router.get('/preview', async (req, res) => {
  try {
    const { address } = req.query;

    if (!address) {
      return res.status(400).json({ message: 'Query parameter "address" is required.' });
    }

    const apiKey = process.env.GOOGLE_API_KEY || 'DUMMY_GOOGLE_API_KEY_FOR_TESTING';

    // Construct URL with proper encoding
    const url = `https://maps.googleapis.com/maps/api/geocode/json`;
    const params = { address, key: apiKey };

    const { data } = await axios.get(url, { params });

    // Check Google API response status
    if (data.status !== 'OK') {
      return res.status(400).json({
        message: 'Google Maps API returned an error.',
        googleStatus: data.status,
        errorMessage: data.error_message || null,
      });
    }

    return res.json({
      formattedAddress: data.results[0].formatted_address,
      location: data.results[0].geometry.location,
      placeId: data.results[0].place_id,
      raw: data,
    });
  } catch (err) {
    console.error('❌ Google Maps API error:', err.message);
    return res.status(500).json({ message: 'Error fetching data from Google Maps' });
  }
});

module.exports = router;
