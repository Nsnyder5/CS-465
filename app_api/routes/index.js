const express = require('express');
const router = express.Router();

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// Authentication routes (public)
router.post('/register', authController.register);
router.post('/login', authController.login);

// Trips routes: GET is public, POST/PUT/DELETE require a valid JWT
router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(authController.authenticateJWT, tripsController.tripsAddTrip);

router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(authController.authenticateJWT, tripsController.tripsUpdateTrip)
  .delete(authController.authenticateJWT, tripsController.tripsDeleteTrip);

module.exports = router;