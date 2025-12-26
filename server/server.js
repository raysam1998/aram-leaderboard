//import express , cors and dontenv
const cors = require('cors');
const express = require('express');
const dotenv = require('dotenv');

//load api from dotenv
dotenv.config();

console.log("Riot API Key:", process.env.RIOT_API_KEY);


//create express app :
const app = express()
const port = process.env.PORT || 3000;
app.use(cors())

const jsonMiddleware = (req, res, next) => {
  app.use(express.json());
  next();
};

app.use(jsonMiddleware);
app.use(cors());


const summonerRoutes = require('./routes/summoner');



// Basic routes
app.get('/', (req, res) => {
  res.send('ARAM Leaderboard API is running! 🎮');
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok',
    message: 'Health check successful!',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/summoner', summonerRoutes);

//start server

app.listen(port, () => {
  console.log(`🚀 Server listening on http://localhost:${port}`);
  console.log(`📝 API Documentation:`);
  console.log(`   GET /health - Health check`);
  console.log(`   GET /api/summoner/:gameName/:tagLine - Lookup player`);
});