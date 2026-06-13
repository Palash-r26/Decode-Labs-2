const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const users = [];

app.get('/users', (req, res) => {
    res.status(200).json(users);
});

app.post('/users', (req, res) => {
    const { name, email } = req.body;

    if (!name || typeof name !== 'string') {
        return res.status(400).json({ error: 'Name is required and must be a string' });
    }

    if (!email || typeof email !== 'string') {
        return res.status(400).json({ error: 'Email is required and must be a string' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email
    };
    
    users.push(newUser);

    res.status(201).json(newUser);
});

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

