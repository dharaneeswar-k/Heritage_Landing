const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');
const HeritagePlace = require('../models/HeritagePlace');
const places = [
    {
        name: "Ramanathaswamy Temple",
        description: "A Hindu temple dedicated to the god Shiva located on Rameswaram island in the state of Tamil Nadu, India. It is one of the twelve Jyotirlinga temples.",
        region: "Rameswaram",
        category: "Temple",
        images: ["https://loremflickr.com/800/600/temple,rameswaram"],
        location: { lat: 9.2882, lng: 79.3174, address: "Rameswaram, Tamil Nadu 623526" },
        history: "The temple has the longest corridor among all Hindu temples in India.",
        architecturalStyle: "Dravidian",
        visitingHours: "5:00 AM - 1:00 PM, 3:00 PM - 9:00 PM",
        entryFee: "Free (Special Darshan charges apply)",
        featured: true
    },
    {
        name: "Kapaleeshwarar Temple",
        description: "A Hindu temple dedicated to Shiva located in Mylapore, Chennai. The temple is built in the Dravidian architecture style.",
        region: "Chennai",
        category: "Temple",
        images: ["https://loremflickr.com/800/600/temple,mylapore"],
        location: { lat: 13.0335, lng: 80.2705, address: "Mylapore, Chennai, Tamil Nadu 600004" },
        history: "Originally built by the Pallavas in the 7th century, rebuilt by Vijayanagara kings.",
        architecturalStyle: "Dravidian",
        visitingHours: "5:00 AM - 12:30 PM, 4:00 PM - 9:30 PM",
        entryFee: "Free",
        featured: false
    },
    {
        name: "Thanjavur Maratha Palace",
        description: "The official residence of the Bhonsle family who ruled over the Tanjore region from 1674 to 1855.",
        region: "Thanjavur",
        category: "History",
        images: ["https://loremflickr.com/800/600/palace,thanjavur"],
        location: { lat: 10.7870, lng: 79.1378, address: "Thanjavur, Tamil Nadu 613009" },
        history: "Constructed by the rulers of Thanjavur Nayak kingdom.",
        architecturalStyle: "Nayak and Maratha",
        visitingHours: "9:00 AM - 6:00 PM",
        entryFee: "₹50",
        featured: true
    },
    {
        name: "Gingee Fort",
        description: "Also known as Senji Fort, it is one of the surviving forts in Tamil Nadu, India. It lies in Villupuram District, 160 kilometres from the state capital, Chennai.",
        region: "Villupuram",
        category: "History",
        images: ["https://loremflickr.com/800/600/fort,gingee"],
        location: { lat: 12.2572, lng: 79.4194, address: "Gingee, Villupuram, Tamil Nadu" },
        history: "Called the 'Troy of the East' by the British.",
        architecturalStyle: "Military Architecture",
        visitingHours: "9:00 AM - 5:00 PM",
        entryFee: "₹25",
        featured: true
    },
    {
        name: "Arunachalesvara Temple",
        description: "A Hindu temple dedicated to the deity Shiva, located at the base of Arunachala hill in the town of Thiruvannamalai in Tamil Nadu, India.",
        region: "Thiruvannamalai",
        category: "Temple",
        images: ["https://loremflickr.com/800/600/temple,annamalai"],
        location: { lat: 12.2319, lng: 79.0677, address: "Thiruvannamalai, Tamil Nadu 606601" },
        history: "One of the Pancha Bhoota Stalas, associated with the element of Fire.",
        architecturalStyle: "Dravidian",
        visitingHours: "5:30 AM - 12:30 PM, 3:30 PM - 9:30 PM",
        entryFee: "Free",
        featured: true
    },
    {
        name: "Mahabalipuram Butter Ball",
        description: "Krishna's Butterball is a gigantic granite boulder resting on a short incline in the historical town of Mahabalipuram in India.",
        region: "Mahabalipuram",
        category: "Nature",
        images: ["https://loremflickr.com/800/600/rock,butterball"],
        location: { lat: 12.6186, lng: 80.1928, address: "Mahabalipuram, Tamil Nadu 603104" },
        history: "A natural balancing rock that defies gravity.",
        architecturalStyle: "Natural Formation",
        visitingHours: "6:00 AM - 6:00 PM",
        entryFee: "Included in Group Ticket",
        featured: false
    },
    {
        name: "Srirangam Ranganathaswamy Temple",
        description: "The Srirangam Ranganathaswamy temple is a Hindu temple dedicated to Ranganatha, a reclining form of the Hindu deity Vishnu.",
        region: "Trichy",
        category: "Temple",
        images: ["https://loremflickr.com/800/600/temple,srirangam"],
        location: { lat: 10.8560, lng: 78.6922, address: "Srirangam, Tiruchirappalli, Tamil Nadu 620006" },
        history: "It is the largest functioning Hindu temple in the world.",
        architecturalStyle: "Dravidian",
        visitingHours: "6:00 AM - 9:00 PM",
        entryFee: "Free",
        featured: true
    },
    {
        name: "Dhanushkodi",
        description: "An abandoned town at the south-eastern tip of Pamban Island of the state of Tamil Nadu in India.",
        region: "Rameswaram",
        category: "History",
        images: ["https://loremflickr.com/800/600/beach,dhanushkodi"],
        location: { lat: 9.1772, lng: 79.4187, address: "Dhanushkodi, Tamil Nadu" },
        history: "Destroyed during the 1964 Rameswaram cyclone.",
        architecturalStyle: "Ruins",
        visitingHours: "6:00 AM - 6:00 PM",
        entryFee: "Free",
        featured: false
    },
    {
        name: "Padmanabhapuram Palace",
        description: "A magnificent wooden palace of the 16th century, located in Kanyakumari district.",
        region: "Kanyakumari",
        category: "History",
        images: ["https://loremflickr.com/800/600/palace,wood"],
        location: { lat: 8.2507, lng: 77.3267, address: "Padmanabhapuram, Tamil Nadu" },
        history: "Former capital city of the erstwhile Hindu Kingdom of Travancore.",
        architecturalStyle: "Kerala Architecture",
        visitingHours: "9:00 AM - 4:30 PM (Monday Closed)",
        entryFee: "₹35",
        featured: true
    },
    {
        name: "Chidambaram Nataraja Temple",
        description: "A Hindu temple dedicated to Nataraja – Shiva as the lord of dance.",
        region: "Chidambaram",
        category: "Temple",
        images: ["https://loremflickr.com/800/600/temple,chidambaram"],
        location: { lat: 11.3996, lng: 79.6935, address: "Chidambaram, Tamil Nadu 608001" },
        history: "Represents the element of Sky (Akasha).",
        architecturalStyle: "Dravidian",
        visitingHours: "6:00 AM - 12:00 PM, 5:00 PM - 10:00 PM",
        entryFee: "Free",
        featured: true
    },
    {
        name: "Pichavaram Mangrove Forest",
        description: "The second largest mangrove forest in the world, located near Chidambaram.",
        region: "Chidambaram",
        category: "Nature",
        images: ["https://loremflickr.com/800/600/forest,mangrove"],
        location: { lat: 11.4285, lng: 79.7758, address: "Pichavaram, Tamil Nadu" },
        history: "A unique eco-system consisting of islands separated by backwater.",
        architecturalStyle: "Natural",
        visitingHours: "8:00 AM - 6:00 PM",
        entryFee: "Boating Charges Apply",
        featured: false
    },
    {
        name: "Vellore Fort",
        description: "A large 16th-century fort situated in heart of the Vellore city.",
        region: "Vellore",
        category: "History",
        images: ["https://loremflickr.com/800/600/fort,vellore"],
        location: { lat: 12.9205, lng: 79.1325, address: "Vellore, Tamil Nadu" },
        history: "Known for its grand ramparts, wide moat and robust masonry.",
        architecturalStyle: "Military Architecture",
        visitingHours: "8:00 AM - 6:00 PM",
        entryFee: "₹15",
        featured: false
    },
    {
        name: "Kanchipuram Kailasanathar Temple",
        description: "The oldest structure in Kanchipuram. Dedicated to Lord Shiva, it is known for its historical importance.",
        region: "Kanchipuram",
        category: "Temple",
        images: ["https://loremflickr.com/800/600/temple,kanchi"],
        location: { lat: 12.8422, lng: 79.6896, address: "Kanchipuram, Tamil Nadu" },
        history: "Built by the Pallava Dynasty in the 8th century.",
        architecturalStyle: "Pallava Architecture",
        visitingHours: "6:00 AM - 12:00 PM, 4:00 PM - 7:00 PM",
        entryFee: "Free",
        featured: true
    },
    {
        name: "Hogenakkal Falls",
        description: "A waterfall in South India on the Kaveri river, sometimes referred to as the 'Niagara of India'.",
        region: "Dharmapuri",
        category: "Nature",
        images: ["https://loremflickr.com/800/600/waterfall,hogenakkal"],
        location: { lat: 12.1182, lng: 77.7770, address: "Dharmapuri, Tamil Nadu" },
        history: "Famous for medicinal baths and oil massages.",
        architecturalStyle: "Natural",
        visitingHours: "Sunrise to Sunset",
        entryFee: "Free",
        featured: true
    },
    {
        name: "Chettinad Palace",
        description: "An example of the indigenous Chettinad architecture.",
        region: "Karaikudi",
        category: "History",
        images: ["https://loremflickr.com/800/600/palace,chettinad"],
        location: { lat: 10.0768, lng: 78.7779, address: "Kanadukathan, Karaikudi, Tamil Nadu" },
        history: "Built in 1912 by Dr. Annamalai Chettiar.",
        architecturalStyle: "Chettinad",
        visitingHours: "9:00 AM - 5:00 PM",
        entryFee: "Entry with permission",
        featured: true
    }
];
const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
        const placeNames = places.map(p => p.name);
        await HeritagePlace.deleteMany({ name: { $in: placeNames } });
        console.log("Cleared existing copies of seeded places");
        await HeritagePlace.insertMany(places);
        console.log("Seeded 15 new places successfully");
        mongoose.disconnect();
    } catch (err) {
        console.error("Seeding failed:", err);
    }
};
seedDB();
