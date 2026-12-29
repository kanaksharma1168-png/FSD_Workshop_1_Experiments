const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

async function main() {
    try {
        await client.connect();
        console.log('Connected to MongoDB successfully!');

        const db = client.db('experimentDB');
        console.log('Database selected:', db.databaseName);

    } catch (error) {
        console.log('Connection failed:', error.message);
    } finally {
        await client.close();
    }
}

main();