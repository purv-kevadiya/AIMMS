#!/bin/bash

# AIMMS 2.O Database Setup Script for Linux/Mac
# This script automatically creates the AIMMS2O database

echo ""
echo "========================================"
echo "  AIMMS 2.O Database Setup"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed or not in PATH"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "[INFO] Node.js found"
echo "[INFO] Initializing database..."
echo ""

# Run the Node.js initialization script
node init-database-node.js

if [ $? -eq 0 ]; then
    echo ""
    echo "========================================"
    echo "  Database setup completed successfully!"
    echo "========================================"
    echo ""
else
    echo ""
    echo "========================================"
    echo "  Database setup failed!"
    echo "========================================"
    echo ""
    exit 1
fi

