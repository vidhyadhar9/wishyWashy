const express = require('express');
const user = require('./controller/user');
const profile = require('./controller/profile');  
const order = require('./controller/orders');
const app = express();
require('dotenv').config();
const mongoose = require('mongoose');   
const dbURI = process.env.MONGODB_URI;

mongoose.connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err));

// Middleware to parse JSON bodies
app.use(express.json());
app.use('/user', user);
app.use('/user', profile);
app.use('/order', order);

// Start the server
app.listen(process.env.PORT, () => {
  console.log(`Server is running at http://localhost:${process.env.PORT}`);
});




module.exports = app;
