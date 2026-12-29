const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(express.json());

const client = new MongoClient('mongodb://127.0.0.1:27017');

let students;

async function startServer() {
    await client.connect();

    const db = client.db('collegeDB');
    students = db.collection('students');

    console.log('Connected to MongoDB');

    app.get('/students', async (req, res) => {
        const data = await students.find().toArray();
        res.json(data);
    });

    app.post('/students', async (req, res) => {
        const result = await students.insertOne(req.body);
        res.json(result);
    });

    app.put('/students/:id', async (req, res) => {
        const result = await students.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );
        res.json(result);
    });

    app.delete('/students/:id', async (req, res) => {
        const result = await students.deleteOne({
            _id: new ObjectId(req.params.id)
        });
        res.json(result);
    });

    app.listen(5000, () => {
        console.log('Server running on port 5000');
    });
}

startServer().catch(console.error);