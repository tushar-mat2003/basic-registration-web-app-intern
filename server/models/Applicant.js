const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  role: String, // intern/volunteer
});

module.exports = mongoose.model("Applicant", applicantSchema);
