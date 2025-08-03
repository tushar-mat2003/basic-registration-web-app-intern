const express = require("express");
const router = express.Router();
const Applicant = require("../models/Applicant");

router.post("/", async (req, res) => {
  const applicant = new Applicant(req.body);
  await applicant.save();
  res.send("Registered Successfully");
});

router.get("/", async (req, res) => {
  const data = await Applicant.find();
  res.json(data);
});

module.exports = router;
