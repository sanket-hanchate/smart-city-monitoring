const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');
const Department = require('../models/Department');
const Complaint = require('../models/Complaint');
const ComplaintHistory = require('../models/ComplaintHistory');
const Announcement = require('../models/Announcement');
const CityInfo = require('../models/CityInfo');

dotenv.config({ path: path.join(__dirname, '../.env') });

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart_city_db');
    console.log('Connected to MongoDB for Seeding...');

    // Clear existing
    await User.deleteMany();
    await Department.deleteMany();
    await Complaint.deleteMany();
    await ComplaintHistory.deleteMany();
    await Announcement.deleteMany();
    await CityInfo.deleteMany();

    console.log('Database cleared.');

    // 1. Seed Departments
    const departments = await Department.insertMany([
      {
        name: 'Water',
        code: 'WTR',
        description: 'Municipal water supply, pipeline maintenance, leakages, and water quality testing.',
        icon: 'Droplet',
        emergencyContact: '1800-222-9283',
        headOfDepartment: 'Eng. Rajesh Sharma',
        activeMaintenance: 'Routine reservoir pressure check in Ward 4 & 5.',
      },
      {
        name: 'Electricity',
        code: 'ELE',
        description: 'Power grid management, high voltage transformer maintenance, and street line issues.',
        icon: 'Zap',
        emergencyContact: '1800-111-3532',
        headOfDepartment: 'Eng. Sunita Verma',
        activeMaintenance: 'Feeder line upgrading near Central Station Substation.',
      },
      {
        name: 'Roads',
        code: 'RDS',
        description: 'Pothole repairs, asphalt resurfacing, road signs, and sidewalk maintenance.',
        icon: 'Road',
        emergencyContact: '1800-444-7623',
        headOfDepartment: 'Mr. Vikram Singh',
        activeMaintenance: 'Overnight paving on Main Metro Expressway (Km 14 to 18).',
      },
      {
        name: 'Garbage',
        code: 'GRB',
        description: 'Solid waste management, bin overflow clearance, recycling pickup, and bio-waste.',
        icon: 'Trash2',
        emergencyContact: '1800-888-0192',
        headOfDepartment: 'Mrs. Priya Nair',
        activeMaintenance: 'Compactor vehicle inspection & daily pickup schedule.',
      },
      {
        name: 'Street Lights',
        code: 'STL',
        description: 'LED street illumination, automatic light sensors, pole repair, and wiring safety.',
        icon: 'Lightbulb',
        emergencyContact: '1800-777-4411',
        headOfDepartment: 'Eng. Amit Kulkarni',
        activeMaintenance: 'Replacing sodium lamps with 120W Smart LEDs in Sector 7.',
      },
      {
        name: 'Drainage',
        code: 'DRN',
        description: 'Stormwater drain clearing, sewage pipe blockages, and flood prevention pumps.',
        icon: 'Waves',
        emergencyContact: '1800-999-3322',
        headOfDepartment: 'Eng. Manoj Kumar',
        activeMaintenance: 'Pre-monsoon drain desilting drive in low-lying zones.',
      },
      {
        name: 'Traffic',
        code: 'TRF',
        description: 'Traffic light signal failures, signal timers, speed breaker maintenance, and road safety.',
        icon: 'TrafficCone',
        emergencyContact: '1800-333-8899',
        headOfDepartment: 'Officer R. S. Deshmukh',
        activeMaintenance: 'Installing automated AI camera sensors at Market Junction.',
      },
    ]);

    console.log('Departments seeded.');

    // 2. Seed Users
    const admin = await User.create({
      name: 'System Admin',
      email: 'admin@smartcity.gov.in',
      password: 'Admin@123',
      phone: '+91 98765 00001',
      whatsapp: '919876500001',
      role: 'Admin',
      city: 'Smart City Metro',
      pinCode: '400001',
    });

    const officer = await User.create({
      name: 'Chief Officer - Ward A',
      email: 'officer@smartcity.gov.in',
      password: 'Officer@123',
      phone: '+91 98765 00002',
      whatsapp: '919876500002',
      role: 'Officer',
      department: 'All',
      city: 'Smart City Metro',
      pinCode: '400001',
    });

    const supWater = await User.create({
      name: 'Ramesh Patel (Water Sup)',
      email: 'sup.water@smartcity.gov.in',
      password: 'Supervisor@123',
      phone: '+91 98765 11111',
      whatsapp: '919876511111',
      role: 'Supervisor',
      department: 'Water',
      city: 'Smart City Metro',
      pinCode: '400001',
      address: 'Municipal Water Office, Ward 1',
    });

    const supElec = await User.create({
      name: 'Suresh Mehta (Power Sup)',
      email: 'sup.power@smartcity.gov.in',
      password: 'Supervisor@123',
      phone: '+91 98765 22222',
      whatsapp: '919876522222',
      role: 'Supervisor',
      department: 'Electricity',
      city: 'Smart City Metro',
      pinCode: '400002',
      address: 'Substation Division 2',
    });

    const supRoads = await User.create({
      name: 'Anil Gupta (Roads Sup)',
      email: 'sup.roads@smartcity.gov.in',
      password: 'Supervisor@123',
      phone: '+91 98765 33333',
      whatsapp: '919876533333',
      role: 'Supervisor',
      department: 'Roads',
      city: 'Smart City Metro',
      pinCode: '400003',
      address: 'Works Depot 3',
    });

    const supGarbage = await User.create({
      name: 'Kavita Roy (Garbage Sup)',
      email: 'sup.garbage@smartcity.gov.in',
      password: 'Supervisor@123',
      phone: '+91 98765 44444',
      whatsapp: '919876544444',
      role: 'Supervisor',
      department: 'Garbage',
      city: 'Smart City Metro',
      pinCode: '400004',
      address: 'Sanitation Depot 4',
    });

    const citizen = await User.create({
      name: 'Rohan Sharma (Citizen)',
      email: 'citizen@gmail.com',
      password: 'Citizen@123',
      phone: '+91 98200 99999',
      whatsapp: '919820099999',
      role: 'Citizen',
      city: 'Smart City Metro',
      pinCode: '400001',
      address: 'Flat 402, Green Heights, Sector 12',
    });

    console.log('Users seeded.');

    // 3. Seed City Information
    await CityInfo.create({
      weather: { temperature: 29, condition: 'Sunny / Partly Cloudy', humidity: 62, windSpeed: '12 km/h' },
      airQuality: { aqi: 68, status: 'Good (Satisfactory)', pm25: 19, pm10: 44 },
      waterStorage: { capacityPercentage: 88, status: 'Full Reserve', reservoirLevel: '49.2 meters' },
      electricityStatus: { gridStatus: 'Optimal (99.8% Uptime)', activeOutages: 0, affectedAreas: [] },
      garbageCollection: { scheduleToday: 'On Schedule - Ward 1 to 14', trucksActive: 46, completionRate: 85 },
      traffic: { status: 'Normal Flow', congestedRoutes: ['Metro Highway - Light Delays'] },
      emergencyAlerts: [
        {
          title: 'Scheduled Water Pipe Flush',
          description: 'Routine maintenance in Ward 1 on 28th July from 02:00 AM to 05:00 AM.',
          severity: 'Info',
        },
      ],
    });

    // 4. Seed Announcements
    await Announcement.create([
      {
        title: 'Water Pipeline Upgradation Works in Progress',
        content: 'Water supply pipeline installation is active in Ward 1 (PIN 400001). Low water pressure expected between 2 PM to 5 PM.',
        department: 'Water',
        pinCode: '400001',
        postedBy: supWater._id,
        priority: 'Important',
      },
      {
        title: 'Overnight Road resurfacing on Highway Connector',
        content: 'Road resurfacing work scheduled tonight from 11 PM to 5 AM. Drivers are requested to take alternative Ring Road route.',
        department: 'Roads',
        pinCode: '400003',
        postedBy: supRoads._id,
        priority: 'Normal',
      },
    ]);

    // 5. Seed Demo Complaints
    const currentYear = new Date().getFullYear();

    const cmp1 = await Complaint.create({
      complaintId: `CMP-${currentYear}-000001`,
      citizen: citizen._id,
      department: 'Water',
      complaintType: 'Major Main Pipeline Leakage',
      description: 'Clean drinking water is bursting out of broken joint on main street road causing waterlogging.',
      imageUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?w=600',
      status: 'Working',
      priority: 'High',
      assignedSupervisor: supWater._id,
      location: {
        latitude: 19.076,
        longitude: 72.8777,
        address: 'Near Gate 2, Metro Station Road',
        city: 'Smart City Metro',
        state: 'State Hub',
        pinCode: '400001',
      },
      workNotes: 'Repair crew deployed on site with replacement PVC junction valve.',
    });

    await ComplaintHistory.create([
      { complaint: cmp1._id, status: 'Pending', updatedBy: citizen._id, remarks: 'Complaint logged by citizen' },
      { complaint: cmp1._id, status: 'Accepted', updatedBy: supWater._id, remarks: 'Inspection team dispatched' },
      { complaint: cmp1._id, status: 'Working', updatedBy: supWater._id, remarks: 'Excavation started for main pipe replacing' },
    ]);

    const cmp2 = await Complaint.create({
      complaintId: `CMP-${currentYear}-000002`,
      citizen: citizen._id,
      department: 'Garbage',
      complaintType: 'Community Dumpster Overflow',
      description: 'Community garbage container has not been emptied for 3 days attracting stray animals and odor.',
      imageUrl: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=600',
      status: 'Resolved',
      priority: 'Medium',
      assignedSupervisor: supGarbage._id,
      proofImageUrl: 'https://images.unsplash.com/photo-1611284446314-60a55ac0d49d?w=600',
      location: {
        latitude: 19.082,
        longitude: 72.889,
        address: 'Sector 4 Shopping Complex Alley',
        city: 'Smart City Metro',
        state: 'State Hub',
        pinCode: '400004',
      },
      workNotes: 'Heavy compactor truck deployed. Dumpster sanitized & sprayed.',
      resolutionDate: new Date(),
    });

    await ComplaintHistory.create([
      { complaint: cmp2._id, status: 'Pending', updatedBy: citizen._id, remarks: 'Complaint registered' },
      { complaint: cmp2._id, status: 'Accepted', updatedBy: supGarbage._id, remarks: 'Assigned to Sanitation Unit 4' },
      { complaint: cmp2._id, status: 'Working', updatedBy: supGarbage._id, remarks: 'Compactor vehicle clearing area' },
      { complaint: cmp2._id, status: 'Resolved', updatedBy: supGarbage._id, remarks: 'Waste cleared and sanitized' },
    ]);

    const cmp3 = await Complaint.create({
      complaintId: `CMP-${currentYear}-000003`,
      citizen: citizen._id,
      department: 'Street Lights',
      complaintType: 'Flickering & Dark Street Lamps',
      description: 'Dark alley near school due to 4 consecutive non-functional street lamps creating safety hazard.',
      imageUrl: '',
      status: 'Pending',
      priority: 'Low',
      assignedSupervisor: null,
      location: {
        latitude: 19.065,
        longitude: 72.864,
        address: 'School Lane, Block B',
        city: 'Smart City Metro',
        state: 'State Hub',
        pinCode: '400002',
      },
    });

    await ComplaintHistory.create({
      complaint: cmp3._id,
      status: 'Pending',
      updatedBy: citizen._id,
      remarks: 'Complaint registered by citizen',
    });

    console.log('Complaints seeded successfully!');
    console.log('\n--- SEED COMPLETE ---');
    console.log('Credentials to test:');
    console.log('1. Citizen:    email: citizen@gmail.com           password: Citizen@123');
    console.log('2. Supervisor: email: sup.water@smartcity.gov.in  password: Supervisor@123');
    console.log('3. Officer:    email: officer@smartcity.gov.in    password: Officer@123');
    console.log('4. Admin:      email: admin@smartcity.gov.in      password: Admin@123');

    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error);
    process.exit(1);
  }
};

seedDB();
