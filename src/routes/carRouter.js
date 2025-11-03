const express = require("express");
const router = express.Router();

const carController = require("../controllers/carController");

const authenticateToken = require("../middleware/authMiddleware");
const checkRole = require("../middleware/roleMiddleware");

router.get("/", authenticateToken, carController.getAllCars);

router.post(
  "/",
  authenticateToken,
  checkRole('admin'),
  carController.createCar
);

module.exports = router;