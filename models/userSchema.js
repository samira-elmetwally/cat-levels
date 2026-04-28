const mongoose = require('mongoose');

const user = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: Number, required: true },
    circle: { type: String, required: true },
    level: { type: String, required: true }

});

const myModel = mongoose.model('myCollection', user);

module.exports = myModel; 