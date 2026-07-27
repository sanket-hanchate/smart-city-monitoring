const CityInfo = require('../models/CityInfo');

// @desc    Get Public Information Dashboard metrics
// @route   GET /api/public/city-info
// @access  Public
exports.getCityInfo = async (req, res, next) => {
  try {
    let cityInfo = await CityInfo.findOne();

    if (!cityInfo) {
      // Default initial mock parameters
      cityInfo = await CityInfo.create({
        weather: {
          temperature: 29,
          condition: 'Clear Sky',
          humidity: 58,
          windSpeed: '14 km/h',
        },
        airQuality: {
          aqi: 64,
          status: 'Good (Satisfactory)',
          pm25: 18,
          pm10: 42,
        },
        waterStorage: {
          capacityPercentage: 86,
          status: 'Optimal Reserve',
          reservoirLevel: '48.5 meters',
        },
        electricityStatus: {
          gridStatus: 'Operational (99.8% Uptime)',
          activeOutages: 0,
          affectedAreas: ['None'],
        },
        garbageCollection: {
          scheduleToday: 'Active - Wards 1 to 14',
          trucksActive: 48,
          completionRate: 82,
        },
        traffic: {
          status: 'Smooth Flow across Key Corridors',
          congestedRoutes: ['Ring Road Flyover - Minor Delay (10 min)'],
        },
        emergencyAlerts: [
          {
            title: 'Scheduled Water Pipe Flush',
            description: 'Routine maintenance flush in Zone 4 on 28th July from 02:00 to 05:00 AM.',
            severity: 'Info',
          },
        ],
      });
    }

    res.status(200).json({
      success: true,
      cityInfo,
    });
  } catch (error) {
    next(error);
  }
};
