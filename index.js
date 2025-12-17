require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const URL=require('./models/url')
const PORT = process.env.PORT||3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/url-shortener';
const urlRoute = require('./routes/url')

const app = express();

app.use(express.json());
app.use('/url',urlRoute);

mongoose.connect(MONGODB_URI).then(()=>{
    console.log("Connected to MongoDB");
    app.listen(PORT, ()=>console.log(`Server is running on port ${PORT}`));
})
.catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

