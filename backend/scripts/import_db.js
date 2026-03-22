const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// New MongoDB URI provided by the user
const NEW_MONGO_URI = 'mongodb://dbuser:pipecwkGlM44z74g@ac-n5irnrf-shard-00-00.uyovg7r.mongodb.net:27017,ac-n5irnrf-shard-00-01.uyovg7r.mongodb.net:27017,ac-n5irnrf-shard-00-02.uyovg7r.mongodb.net:27017/?ssl=true&replicaSet=atlas-v4j83m-shard-0&authSource=admin&appName=Cluster0';

const importData = async () => {
    try {
        const seedDataPath = path.join(__dirname, '../../seed_copy.js');
        if (!fs.existsSync(seedDataPath)) {
            console.error('seed_copy.js not found at the project root.');
            process.exit(1);
        }

        const data = require(seedDataPath);

        console.log('Connecting to NEW MongoDB instance...');
        await mongoose.connect(NEW_MONGO_URI);
        console.log('Connected successfully!');

        for (const [collectionName, documents] of Object.entries(data)) {
            if (!Array.isArray(documents) || documents.length === 0) {
                console.log(`Skipping empty collection: ${collectionName}`);
                continue;
            }

            console.log(`Injecting ${documents.length} documents into collection: ${collectionName}...`);

            // Re-map _id if it exists to avoid type errors during insertion
            const formattedDocs = documents.map(doc => {
                const newDoc = { ...doc };
                // If _id is already an object (like from MongoDB export), keep it as is
                // but if we were using mongoose models we might need to handle it differently.
                // Here we are using direct collection access for flexibility.
                return newDoc;
            });

            // Using direct db collection for injection
            const collection = mongoose.connection.db.collection(collectionName);

            // Clear existing data (as per user preference if overwrite was chosen, 
            // but here we are doing a fresh injection into what is presumably a new/empty DB)
            // console.log(`Clearing existing data in ${collectionName}...`);
            // await collection.deleteMany({});

            try {
                const result = await collection.insertMany(formattedDocs, { ordered: false });
                console.log(`Successfully inserted ${result.insertedCount} documents into ${collectionName}.`);
            } catch (insertError) {
                if (insertError.code === 11000) {
                    console.log(`Some documents already exist in ${collectionName}. Inserted ${insertError.result.nInserted} new documents.`);
                } else {
                    console.error(`Error inserting into ${collectionName}:`, insertError.message);
                }
            }
        }

        console.log('All data injection operations completed.');
        await mongoose.disconnect();
        console.log('Disconnected from MongoDB.');
        process.exit(0);

    } catch (error) {
        console.error('Injection failed:', error);
        process.exit(1);
    }
};

importData();
