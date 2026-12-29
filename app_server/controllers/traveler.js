const tripsEndpoint = 'http://127.0.0.1:3000/api/trips';

const renderTravel = (req, res, responseBody) => {
  let message = null;
  let trips = [];

  if (!Array.isArray(responseBody)) {
    message = 'API lookup error';
  } else if (!responseBody.length) {
    message = 'No trips exist in the database';
  } else {
    trips = responseBody;
  }

  res.render('travel', {
    title: 'Travlr Getaways',
    trips,
    message
  });
};

/* GET travel view */
const travel = async (req, res) => {
  try {
    const response = await fetch(tripsEndpoint);
    const data = await response.json();
    renderTravel(req, res, response.ok ? data : { message: data.message });
  } catch (err) {
    console.error('Error fetching trips from API:', err);
    renderTravel(req, res, { message: err.message });
  }
};

module.exports = {
  travel
};