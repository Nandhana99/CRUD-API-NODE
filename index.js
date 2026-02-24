const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let users = [
    { id: 1, name: "Anjali" },
    { id: 2, name: "Rahul" }
];

// GET - Read all users
app.get('/users', (req, res) => {
    res.json(users);
});

// POST - Add new user
app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT - Update user
app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id == req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = req.body.name;
    res.json(user);
});

// DELETE - Remove user
app.delete('/users/:id', (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    res.json({ message: "User deleted" });
});

app.listen(port, () => {
    console.log("Server running at http://localhost:3000");
});