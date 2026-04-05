const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const studentRoutes = require('./routes/studentRoutes');

const app = express();

app.use(cors());
app.use(express.json()); // Built-in middleware parses JSON (replaces body-parser)

mongoose.connect('mongodb://localhost:27017/studentdb', { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log("Database Connected"))
  .catch(err => console.log(err));

app.use('/students', studentRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
