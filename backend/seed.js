const mongoose = require('mongoose');
const User = require('./src/models/User');
const Lead = require('./src/models/Lead');
const dotenv = require('dotenv');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Lead.deleteMany({});

    // Create Admin
    const admin = await User.create({
      name: 'Faizan Admin',
      email: 'admin@edcrm.com',
      password: 'password123',
      role: 'admin'
    });

    // Create Counsellor
    const counsellor = await User.create({
      name: 'John Counsellor',
      email: 'john@edcrm.com',
      password: 'password123',
      role: 'counsellor'
    });

    // Create some leads
    const leads = [
      {
        name: 'Alice Smith',
        phone: '9876543210',
        email: 'alice@example.com',
        courseInterest: 'Full Stack Web Dev',
        status: 'New',
        source: 'Google Ads',
        assignedCounsellor: counsellor._id,
        education: { qualification: 'B.Tech', college: 'MIT', passingYear: 2023 }
      },
      {
        name: 'Bob Johnson',
        phone: '9876543211',
        email: 'bob@example.com',
        courseInterest: 'Data Science',
        status: 'Connected',
        source: 'Instagram',
        assignedCounsellor: counsellor._id,
        education: { qualification: 'BCA', college: 'Stanford', passingYear: 2022 }
      },
      {
        name: 'Charlie Brown',
        phone: '9876543212',
        email: 'charlie@example.com',
        courseInterest: 'UI/UX Design',
        status: 'Enrolled',
        source: 'Referral',
        assignedCounsellor: admin._id,
        education: { qualification: 'BFA', college: 'Yale', passingYear: 2024 }
      }
    ];

    await Lead.insertMany(leads);

    console.log('Seeding completed successfully!');
    process.exit();
  } catch (err) {
    console.error('Error seeding data:', err);
    process.exit(1);
  }
};

seedData();
