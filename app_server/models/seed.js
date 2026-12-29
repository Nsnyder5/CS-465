const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('./db');
const Trip = require('./travlr');

const seedTrips = async () => {
  const tripsPath = path.join(__dirname, '..', '..', 'data', 'trips.json');
  const raw = fs.readFileSync(tripsPath, 'utf8');
  const trips = JSON.parse(raw);

  const normalized = trips.map((trip, index) => ({
    code: trip.code || `REEF${index + 1}`,
    name: trip.name,
    length: trip.length || '4 nights / 5 days',
    start: trip.start ? new Date(trip.start) : new Date('2027-05-01T00:00:00Z'),
    resort: trip.resort || 'Coral Sands, Reef',
    perPerson: trip.perPerson || '$799.00',
    image: trip.image,
    description: trip.description
  }));

  await Trip.deleteMany({});
  await Trip.insertMany(normalized);
  console.log(`Seeded ${normalized.length} trips into MongoDB.`);
  await mongoose.connection.close();
};

seedTrips().catch((err) => {
  console.error('Seed failed:', err);
  mongoose.connection.close().finally(() => process.exit(1));
});