const mongoose = require('mongoose');
module.exports = function(){
  const uri = process.env.MONGO_URI;
  if(!uri) { console.error("MONGO_URI not set in .env"); return; }
  mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(()=> console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err.message));
};
