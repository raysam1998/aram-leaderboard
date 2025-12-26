//import express , cors and dontenv
const cors = require('cors');
const express = require('express');
const dotenv = require('dotenv');


//create express app :
const app = express()
const port = 3000
app.use(cors())

const jsonMiddleware = (req, res, next) => {
  app.use(express.json());
  next();
};

app.use(jsonMiddleware);


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/health', (req, res) => {
  res.json({ message: 'Health check successful!' })
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

//basic copypasta scaffolding for the express gate

// TODO: Import express, cors, dotenv
// TODO: Create Express app
// TODO: Add middleware (cors, json)
// TODO: Create /health route
// TODO: Listen on PORT