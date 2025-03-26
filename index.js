const express = require("express");
const app = express();
require("dotenv").config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const port = process.env.PORT || 5000;
const cors = require("cors");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const { connect } = require("./connectDB/connect");
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

//Connect to DB
connect()

//Routes
const paitingsRoute = require("./Routes/paitingsRoute");
app.use("/paitings", paitingsRoute);

//hello world
app.get("/", (req, res) => {
  res.send("Neura AI Server Is Running........");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
