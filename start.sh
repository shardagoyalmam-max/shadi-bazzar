#!/bin/bash

# ShaadiBazaar - Startup Script
# शादी बज़ार - शुरुआत करने की स्क्रिप्ट

echo "🎉 ShaadiBazaar - Wedding Marketplace"
echo "======================================"
echo ""

PROJECT_DIR="/Users/bhavyagedar/PROJECT SHADI BAZZER"
FRONTEND_DIR="$PROJECT_DIR/frontend"

echo "📁 Project Location: $PROJECT_DIR"
echo ""

# Check if Node.js is installed
if command -v node &> /dev/null; then
    echo "✅ Node.js found"
    echo ""
    echo "Starting with Node.js Server..."
    cd "$PROJECT_DIR"
    npm install
    npm start
else
    echo "⚠️  Node.js not found. Using Python HTTP Server instead..."
    echo ""
    echo "Starting with Python HTTP Server..."
    cd "$FRONTEND_DIR"
    python3 -m http.server 3000
fi
