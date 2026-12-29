
const express = require('express');
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: 'John', branch: 'CSE' },
    { id: 2, name: 'Alice', branch: 'IT' }
];

app.get('/students', (req, res) => {
    res.json(students);
});

app.get('/students/:id', (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
});

app.post('/students', (req, res) => {
    const student = {
        id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name: req.body.name,
        branch: req.body.branch
    };
    students.push(student);
    res.status(201).json(student);
});

app.put('/students/:id', (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));
    if (!student) return res.status(404).json({ message: 'Student not found' });

    student.name = req.body.name;
    student.branch = req.body.branch;
    res.json(student);
});

app.delete('/students/:id', (req, res) => {
    const index = students.findIndex(s => s.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).json({ message: 'Student not found' });

    students.splice(index, 1);
    res.json({ message: 'Student deleted successfully' });
});

app.listen(5000, () => {
    console.log('Server running at http://localhost:5000');
});
