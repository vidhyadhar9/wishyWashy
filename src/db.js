//connetion to db

const mongoose = require('mongoose');

const dbURI = 'mongodb://localhost:27017/mydatabase'; // Replace with your MongoDB connection string

mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

module.exports = mongoose;