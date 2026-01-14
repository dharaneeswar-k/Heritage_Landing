const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const path = require('path');
const User = require('../models/User');
const HeritagePlace = require('../models/HeritagePlace');
const Trail = require('../models/Trail');
const Event = require('../models/Event');
const Season = require('../models/Season');
dotenv.config({ path: path.join(__dirname, '../.env') });
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for Seeding...');
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
};
const importData = async () => {
    try {
        await connectDB();
        await User.deleteMany();
        await HeritagePlace.deleteMany();
        await Trail.deleteMany();
        await Event.deleteMany();
        await Season.deleteMany();
        console.log('Data Cleared...');
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const editorPassword = await bcrypt.hash('editor123', 10);
        await User.create({
            username: 'admin',
            password: hashedPassword,
            role: 'admin'
        });
        await User.create({
            username: 'editor',
            password: editorPassword,
            role: 'editor'
        });
        console.log('Users Imported...');
        const places = await HeritagePlace.insertMany([
            {
                name: 'Meenakshi Amman Temple',
                description: 'A historic Hindu temple located on the southern bank of the Vaigai River in the temple city of Madurai, Tamil Nadu, India. It is dedicated to Thirukamakottam Udaya Aachim (Meenakshi), a form of Parvati, and her consort, Sundareshwarar, a form of Shiva.',
                region: 'Madurai',
                category: 'Temple',
                images: [
                    'https://loremflickr.com/800/600/madurai,temple/all?lock=1',
                    'https://loremflickr.com/800/600/indian,temple/all?lock=2'
                ],
                location: { lat: 9.9195, lng: 78.1198, address: 'Madurai Main, Madurai, Tamil Nadu 625001' },
                history: 'Built by King Kulasekara Pandya (1190–1216 CE), giving the temple its current form.',
                architecturalStyle: 'Dravidian architecture',
                visitingHours: '5:00 AM - 12:30 PM, 4:00 PM - 10:00 PM',
                entryFee: 'Free (Special Darshan varies)',
                featured: true
            },
            {
                name: 'Brihadeeswarar Temple',
                description: 'A Hindu temple dedicated to Shiva located in Thanjavur, Tamil Nadu. It is one of the largest South Indian temples and an exemplary example of a fully realized Dravidian architecture.',
                region: 'Thanjavur',
                category: 'Temple',
                images: [
                    'https://loremflickr.com/800/600/thanjavur,temple/all?lock=3'
                ],
                location: { lat: 10.7828, lng: 79.1318, address: 'Membalam Rd, Balaganapathy Nagar, Thanjavur, Tamil Nadu 613007' },
                history: 'Built by Raja Raja Chola I between 1003 and 1010 AD.',
                architecturalStyle: 'Dravidian architecture',
                visitingHours: '6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM',
                entryFee: 'Free',
                featured: true
            },
            {
                name: 'Shore Temple',
                description: 'A structural temple, built with blocks of granite, dating from the 8th century AD. At the time of its creation, the site was a busy port during the reign of Narasimhavarman II of the Pallava dynasty.',
                region: 'Mahabalipuram',
                category: 'History',
                images: [
                    'https://loremflickr.com/800/600/mahabalipuram/all?lock=4'
                ],
                location: { lat: 12.6211, lng: 80.1983, address: 'Mahabalipuram, Tamil Nadu 603104' },
                history: 'Built in 700–728 AD using granite blocks.',
                architecturalStyle: 'Pallava architecture',
                visitingHours: '6:00 AM - 6:00 PM',
                entryFee: 'INR 40 (Indians), INR 600 (Foreigners)',
                featured: true
            },
            {
                name: 'Chettinad Mansions',
                description: 'The region of Chettinad is famous for its fortress-like homes and temples that are architectural marvels. The mansions are known for their wide courtyards, spacious rooms, and embellishments with marble and teak.',
                region: 'Karaikudi',
                category: 'Art',
                images: [
                    'https://loremflickr.com/800/600/mansion,india/all?lock=5'
                ],
                location: { lat: 10.0718, lng: 78.7846, address: 'Karaikudi, Chettinad, Tamil Nadu' },
                history: 'Built by the Nattukottai Chettiars in the 19th and early 20th centuries.',
                architecturalStyle: 'Chettinad architecture',
                visitingHours: '9:00 AM - 5:00 PM',
                entryFee: 'Varies',
                featured: false
            },
            {
                name: 'Vivekananda Rock Memorial',
                description: 'A popular tourist monument in Vavathurai, Kanyakumari, India. It was built in 1970 in honour of Swami Vivekananda who is said to have attained enlightenment on the rock.',
                region: 'Kanyakumari',
                category: 'History',
                images: [
                    'https://loremflickr.com/800/600/kanyakumari,sea/all?lock=6'
                ],
                location: { lat: 8.0780, lng: 77.5550, address: 'Kanyakumari, Tamil Nadu' },
                history: 'Inaugurated in 1970.',
                architecturalStyle: 'Modern with traditional influences',
                visitingHours: '8:00 AM - 4:00 PM',
                entryFee: 'INR 20 + Ferry charges',
                featured: true
            }
        ]);
        console.log('Heritage Places Imported...');
        await Trail.insertMany([
            {
                title: 'Great Living Chola Temples',
                description: 'A journey through the architectural marvels of the Chola Empire, visiting Thanjavur, Gangaikonda Cholapuram, and Darasuram.',
                places: [places[1]._id], 
                duration: '2 Days',
                season: 'Winter',
                theme: 'Architecture',
                image: 'https://loremflickr.com/800/600/thanjavur/all?lock=7'
            },
            {
                title: 'Pallava Coastal Arts',
                description: 'Explore the rock-cut caves and shore temples of Mahabalipuram, a UNESCO World Heritage site.',
                places: [places[2]._id], 
                duration: '1 Day',
                season: 'Winter',
                theme: 'Gems of History',
                image: 'https://loremflickr.com/800/600/mahabalipuram,temple/all?lock=8'
            }
        ]);
        console.log('Trails Imported...');
        await Event.insertMany([
            {
                title: 'Pongal Festival',
                date: new Date('2026-01-14'),
                endDate: new Date('2026-01-17'),
                description: 'The harvest festival of Tamil Nadu, celebrated with great pomp and show. It is a four-day festival giving thanks to nature.',
                location: 'Statewide',
                type: 'Festival',
                images: ['https://loremflickr.com/800/600/pongal,harvest/all?lock=9']
            },
            {
                title: 'Chithirai Festival',
                date: new Date('2026-04-20'),
                endDate: new Date('2026-05-05'),
                description: 'A major celebration in Madurai, enacting the celestial wedding of Goddess Meenakshi and Lord Sundareshwarar.',
                location: 'Madurai',
                type: 'Festival',
                images: ['https://loremflickr.com/800/600/madurai,festival/all?lock=10']
            }
        ]);
        console.log('Events Imported...');
        await Season.insertMany([
            {
                name: 'Summer',
                months: 'April to June',
                description: 'Warm weather. Ideal for visiting hill stations like Ooty and Kodaikanal to escape the heat.',
                bestRegions: ['Ooty', 'Kodaikanal', 'Yercaud'],
                image: 'https://loremflickr.com/800/600/ooty,hills/all?lock=11'
            },
            {
                name: 'Monsoon',
                months: 'July to September',
                description: 'Moderate rains. The landscape creates a lush green scenery. Good for nature trails in non-coastal areas.',
                bestRegions: ['Courtallam', 'Western Ghats'],
                image: 'https://loremflickr.com/800/600/jungle,waterfall/all?lock=12'
            },
            {
                name: 'Winter',
                months: 'October to March',
                description: 'Pleasant weather. The best time to visit temples, beaches, and heritage sites across the state.',
                bestRegions: ['Chennai', 'Madurai', 'Thanjavur', 'Rameswaram'],
                image: 'https://loremflickr.com/800/600/chennai,beach/all?lock=13'
            }
        ]);
        console.log('Seasons Imported...');
        console.log('Data Import Success!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};
importData();
