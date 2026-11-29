const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Facility = require('../models/Facility');
const TimeSlot = require('../models/TimeSlot');
const Review = require('../models/Review');
const Booking = require('../models/Booking');

// Sample data
const sampleUsers = [
    {
        name: 'Admin User',
        email: 'admin@sportconnect.com',
        phone: '9876543210',
        password: '$2a$10$edGZSrkIcrBdCx.WWLpAA.XMY7xcsEt1i6.ck0ZOdNueaEwfDhjd6', // password123
        role: 'admin',
        status: 'active'
    },
    {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543211',
        password: '$2a$10$edGZSrkIcrBdCx.WWLpAA.XMY7xcsEt1i6.ck0ZOdNueaEwfDhjd6', // password123
        role: 'user',
        status: 'active'
    },
    {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '9876543212',
        password: '$2a$10$edGZSrkIcrBdCx.WWLpAA.XMY7xcsEt1i6.ck0ZOdNueaEwfDhjd6', // password123
        role: 'user',
        status: 'active'
    }
];

const sampleFacilities = [
    {
        name: 'City Football Ground',
        sport_type: 'football',
        location: 'Downtown Sports Complex',
        description: 'Premium football ground with professional turf, floodlights, and changing rooms. Perfect for 5-a-side and 7-a-side matches.',
        price_per_hour: 500.00,
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
        status: 'active'
    },
    {
        name: 'National Cricket Stadium',
        sport_type: 'cricket',
        location: 'Sports City, Sector 5',
        description: 'Full-size cricket pitch with professional wickets, practice nets, and spectator seating. Ideal for tournaments.',
        price_per_hour: 700.00,
        image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800',
        status: 'active'
    },
    {
        name: 'Metro Basketball Arena',
        sport_type: 'basketball',
        location: 'Central Sports Hub',
        description: 'Indoor basketball court with wooden flooring, proper hoops, and scoreboards. Great for practice and matches.',
        price_per_hour: 400.00,
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800',
        status: 'active'
    },
    {
        name: 'Badminton Excellence Center',
        sport_type: 'badminton',
        location: 'Greenfield Sports Club',
        description: 'Multiple synthetic badminton courts with proper lighting and non-slip flooring. Rackets available on rent.',
        price_per_hour: 300.00,
        image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800',
        status: 'active'
    },
    {
        name: 'Royal Tennis Club',
        sport_type: 'tennis',
        location: 'Elite Sports Zone',
        description: 'Clay tennis courts with professional nets and ball machines. Coaching available on request.',
        price_per_hour: 600.00,
        image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800',
        status: 'active'
    },
    {
        name: 'Multi-Sport Arena',
        sport_type: 'multi-sport',
        location: 'Universal Sports Complex',
        description: 'Versatile ground suitable for football, cricket, and other sports. Includes equipment storage and restrooms.',
        price_per_hour: 800.00,
        image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800',
        status: 'active'
    }
];

const sampleReviews = [
    {
        user_id: null, // Will be set after user creation
        facility_id: null, // Will be set after facility creation
        rating: 5,
        comment: 'Excellent football ground! The turf is well-maintained and the floodlights are perfect for evening games.'
    },
    {
        user_id: null,
        facility_id: null,
        rating: 4,
        comment: 'Great cricket pitch. The practice nets are very helpful for training sessions.'
    },
    {
        user_id: null,
        facility_id: null,
        rating: 5,
        comment: 'Best basketball court in the city. Wooden flooring is top-notch!'
    },
    {
        user_id: null,
        facility_id: null,
        rating: 4,
        comment: 'Good badminton courts. Lighting could be better but overall great experience.'
    },
    {
        user_id: null,
        facility_id: null,
        rating: 5,
        comment: 'Professional tennis courts. The clay surface is well-maintained.'
    },
    {
        user_id: null,
        facility_id: null,
        rating: 4,
        comment: 'Versatile multi-sport ground. Perfect for our weekend matches.'
    }
];

// Generate time slots for facilities
async function generateTimeSlots(facilities) {
    const timeSlots = [];
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 60); // Next 60 days

    for (const facility of facilities) {
        const currentDate = new Date(startDate);
        
        while (currentDate <= endDate) {
            // Create slots from 6 AM to 10 PM (1-hour slots)
            for (let hour = 6; hour < 22; hour++) {
                const startTime = `${hour.toString().padStart(2, '0')}:00:00`;
                const endTime = `${(hour + 1).toString().padStart(2, '0')}:00:00`;
                
                timeSlots.push({
                    facility_id: facility._id,
                    date: new Date(currentDate),
                    start_time: startTime,
                    end_time: endTime,
                    status: 'available'
                });
            }
            
            currentDate.setDate(currentDate.getDate() + 1);
        }
    }

    return timeSlots;
}

// Seed database
async function seedDatabase() {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/sports_booking');
        console.log('Connected to MongoDB');

        // Clear existing data
        console.log('Clearing existing data...');
        await User.deleteMany({});
        await Facility.deleteMany({});
        await TimeSlot.deleteMany({});
        await Review.deleteMany({});
        await Booking.deleteMany({});
        console.log('Existing data cleared');

        // Insert users
        console.log('Inserting users...');
        const users = await User.insertMany(sampleUsers);
        console.log(`${users.length} users inserted`);

        // Insert facilities
        console.log('Inserting facilities...');
        const facilities = await Facility.insertMany(sampleFacilities);
        console.log(`${facilities.length} facilities inserted`);

        // Generate and insert time slots
        console.log('Generating time slots...');
        const timeSlots = await generateTimeSlots(facilities);
        await TimeSlot.insertMany(timeSlots);
        console.log(`${timeSlots.length} time slots generated`);

        // Insert reviews
        console.log('Inserting reviews...');
        sampleReviews[0].user_id = users[1]._id;
        sampleReviews[0].facility_id = facilities[0]._id;
        sampleReviews[1].user_id = users[1]._id;
        sampleReviews[1].facility_id = facilities[1]._id;
        sampleReviews[2].user_id = users[2]._id;
        sampleReviews[2].facility_id = facilities[2]._id;
        sampleReviews[3].user_id = users[2]._id;
        sampleReviews[3].facility_id = facilities[3]._id;
        sampleReviews[4].user_id = users[1]._id;
        sampleReviews[4].facility_id = facilities[4]._id;
        sampleReviews[5].user_id = users[2]._id;
        sampleReviews[5].facility_id = facilities[5]._id;

        await Review.insertMany(sampleReviews);
        console.log(`${sampleReviews.length} reviews inserted`);

        // Create a sample booking
        console.log('Creating sample booking...');
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        const slot = await TimeSlot.findOne({
            facility_id: facilities[0]._id,
            date: tomorrow,
            start_time: '18:00:00'
        });

        if (slot) {
            const bookingId = `BK${Date.now()}${Math.floor(Math.random() * 10000)}`;
            await Booking.create({
                booking_id: bookingId,
                user_id: users[1]._id,
                facility_id: facilities[0]._id,
                slot_id: slot._id,
                booking_date: tomorrow,
                start_time: slot.start_time,
                end_time: slot.end_time,
                amount: facilities[0].price_per_hour,
                booking_status: 'confirmed',
                payment_status: 'paid'
            });

            // Update slot status to booked
            await TimeSlot.findByIdAndUpdate(slot._id, { status: 'booked' });
            console.log('Sample booking created');
        }

        console.log('\n✅ Database seeded successfully!');
        console.log('\nDefault login credentials:');
        console.log('Admin: admin@sportconnect.com / password123');
        console.log('User: john@example.com / password123');
        console.log('User: jane@example.com / password123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();
