const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");

// Create Ticket
router.post("/create", async (req, res) => {
  try {
    const ticket = await Ticket.create(req.body);
    res.status(201).json(ticket);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
