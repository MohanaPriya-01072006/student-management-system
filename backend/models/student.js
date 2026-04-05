const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: String,
    registerNumber: String,
    department: String,
    year: Number,
    email: String,
    phone: Number
});

module.exports = mongoose.model('Student', studentSchema);
