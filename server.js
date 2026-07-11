
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve the static HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Handle real-time socket connections
io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    // Listen for drawing data from a client
    socket.on('drawing', (data) => {
        // Broadcast the data to all OTHER connected clients
        socket.broadcast.emit('drawing', data);
    });

    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});