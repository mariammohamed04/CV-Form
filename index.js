const express = require('express');
const { connectDb } = require('./db');
const cvRoutes = require('./routes/cvRoutes');
const runQueries = require('./queries'); // 👈 ADD THIS

const app = express();

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', cvRoutes);

async function start() {
  await connectDb(); // DB ready

  console.log('Database ready.');

  await runQueries(); // 👈 THIS prints all queries in terminal

  app.listen(3000, () => {
    console.log('Server running → http://localhost:3000');
  });
}

// start server
start().catch(console.error);