const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).exec();
    if (!trips.length) {
      return res.status(404).json({ message: 'No trips found' });
    }
    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving trips', error: err.message });
  }
};

const tripsReadOne = async (req, res) => {
  try {
    const { tripCode } = req.params;
    const query = mongoose.Types.ObjectId.isValid(tripCode)
      ? { $or: [{ code: tripCode }, { _id: tripCode }] }
      : { code: tripCode };

    const trip = await Trip.findOne(query).exec();
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json(trip);
  } catch (err) {
    return res.status(400).json({ message: 'Invalid trip identifier', error: err.message });
  }
};

module.exports = { tripsList, tripsReadOne };