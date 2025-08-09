const express = require("express");
const app = express();
const cors = require("cors"); // Import cors middleware

// Use CORS middleware to allow cross-origin requests
app.use(cors());

// --- Day 3 Routes ---

// 1. Basic Root Route
app.get("/", (req, res) => {
    res.send("Hello, World!");
});

// 2. Dynamic Route with Parameter (/greet/:name)
app.get("/greet/:name", (req, res) => {
    const name = req.params.name; // Access the 'name' parameter from the URL
    res.send(`Hello, ${name}! Welcome to our server.`);
});

// 3. JSON Response Route (/api/data)
app.get("/api/data", (req, res) => {
    res.json({
        message: "This is a JSON response from the server!",
        status: "success",
        timestamp: new Date().toISOString()
    });
});

// --- Server Start ---
const PORT = 3000; // Define the port your server will listen on
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});