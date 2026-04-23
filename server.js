const express = require('express');
const app = express();

// Middleware (important)
app.use(express.json());

// Dummy Database (array)
let users = [
    { id: 1, name: "Charan", email: "charan@example.com" },
    { id: 2, name: "Ankit", email: "ankit@example.com" },
    { id: 3, name: "Rahul", email: "rahul@example.com" }
];

/*
===================================
ROUTES
===================================
*/

// 1. Home Route
app.get('/', (req, res) => {
    res.send("Welcome to Express Project 🚀");
});

// 2. Get All Users
app.get('/users', (req, res) => {
    res.json(users);
});

// 3. Add User (POST)
app.post('/users', (req, res) => {
    const user = req.body;

    users.push(user);

    res.send("User added successfully");
});

// 4. Get Single User
app.get('/users/:id', (req, res) => {
    const id = req.params.id;

    const user = users[id];

    if(user){
        res.json(user);
    } else {
        res.send("User not found");
    }
});

// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});