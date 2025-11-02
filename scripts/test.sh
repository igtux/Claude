#!/bin/bash

# Test script

set -e

echo "Running tests..."

# Backend tests
echo "Running backend tests..."
cd backend && npm test && cd ..

# Frontend tests
echo "Running frontend tests..."
cd frontend && npm test && cd ..

echo "All tests passed!"
