#!/bin/bash

echo "================================"
echo "MERN Items App - Quick Start"
echo "================================"
echo ""

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check if Node.js is installed
if ! command_exists node; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is installed
if ! command_exists mongod; then
    echo "⚠️  MongoDB is not found. Please ensure MongoDB is installed and running."
fi

# Install dependencies if needed
if [ ! -d "server/node_modules" ]; then
    echo "📦 Installing server dependencies..."
    cd server
    npm install
    cd ..
else
    echo "✅ Server dependencies already installed."
fi

if [ ! -d "client/node_modules" ]; then
    echo "📦 Installing client dependencies..."
    cd client
    npm install
    cd ..
else
    echo "✅ Client dependencies already installed."
fi

echo ""
echo "================================"
echo "Starting MongoDB..."
echo "================================"

# Try to start MongoDB (Mac)
if command_exists brew; then
    brew services start mongodb-community 2>/dev/null
fi

# Try to start MongoDB (Linux)
if command_exists systemctl; then
    sudo systemctl start mongod 2>/dev/null
fi

echo ""
echo "================================"
echo "Starting Backend Server..."
echo "================================"
cd server
npm run dev &
SERVER_PID=$!

sleep 3

echo ""
echo "================================"
echo "Starting Frontend..."
echo "================================"
cd ../client
npm run dev &
CLIENT_PID=$!

echo ""
echo "================================"
echo "Application Started!"
echo "================================"
echo "Backend: http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for processes
wait $SERVER_PID $CLIENT_PID
