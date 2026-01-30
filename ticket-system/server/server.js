require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Ticket = require("./models/Ticket");

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());


app.use("/api/tickets", require("./routes/ticketRoutes"));


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(" MongoDB Connected Successfully (Local)"))
  .catch(err => console.log(" Mongo Error:", err.message));


app.get("/test", async (req, res) => {
  try {
    const t = await Ticket.create({
      customerName: "Test from API",
      issueReported: "Checking DB insert"
    });
    res.json(t);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});





