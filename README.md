# Node.js AI Server

A Node.js server template for AI/ML APIs.

## Features
- Express server
- `/predict` endpoint for ML inference
- `/random_predict` for random input demo
- `/stats` for simulated statistics
- HTML home page
- Dummy ML logic for demonstration

## Usage
Install dependencies and run:
```
npm install express body-parser
node server.js
```

## Endpoints
- `POST /predict` with JSON `{ "features": [1,2,3,4,5] }`
- `GET /random_predict` returns random features and prediction
- `GET /stats` returns simulated stats

This is a minimal demonstration. Replace `dummyPredict` with your real ML model.
