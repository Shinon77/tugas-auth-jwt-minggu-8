require("dotenv").config();
const express = require("express");
const db = require("./src/config/db.js");

const app = express();
const port = 3000;

app.use(express.json()); 

const authRoutes = require("./src/routes/authRoutes");
const carRoutes = require("./src/routes/carRouter");

app.get("/", (req, res) => {
  res.send("Halo! Server Auth JWT Anda sudah berjalan!");
});

app.use("/auth", authRoutes);
app.use("/cars", carRoutes);

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});