const mongoose = require('mongoose');

const cityInfoSchema = new mongoose.Schema(
  {
    weather: {
      temperature: { type: Number, default: 28 },
      condition: { type: String, default: 'Partly Cloudy' },
      humidity: { type: Number, default: 65 },
      windSpeed: { type: String, default: '12 km/h' },
    },
    airQuality: {
      aqi: { type: Number, default: 72 },
      status: { type: String, default: 'Moderate' },
      pm25: { type: Number, default: 22 },
      pm10: { type: Number, default: 45 },
    },
    waterStorage: {
      capacityPercentage: { type: Number, default: 84 },
      status: { type: String, default: 'Sufficient' },
      reservoirLevel: { type: String, default: '45.2 meters' },
    },
    electricityStatus: {
      gridStatus: { type: String, default: 'Optimal (99.4% Uptime)' },
      activeOutages: { type: Number, default: 1 },
      affectedAreas: { type: [String], default: ['Sector 4 Substation Maintenance'] },
    },
    garbageCollection: {
      scheduleToday: { type: String, default: 'On Schedule (Zone 1 - 8)' },
      trucksActive: { type: Number, default: 42 },
      completionRate: { type: Number, default: 78 },
    },
    traffic: {
      status: { type: String, default: 'Normal Flow' },
      congestedRoutes: { type: [String], default: ['Central Express Ring Road (Light Delay)'] },
    },
    emergencyAlerts: [
      {
        title: String,
        description: String,
        severity: { type: String, enum: ['Info', 'Warning', 'Critical'], default: 'Info' },
        updatedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('CityInfo', cityInfoSchema);
