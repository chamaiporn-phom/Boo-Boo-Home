const express = require("express");
const router = express.Router();
const bookingController = require("../Controllers/bookingController");

router.get('/getBooking/:booking_id', bookingController.getBookingSummary);

router.post('/createBooking', bookingController.createBooking);
router.post('/confirm', bookingController.confirmBooking);

module.exports = router;
