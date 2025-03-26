const express = require("express");
const router = express.Router();
const bookingController = require("../Controllers/bookingController");

router.get('/getBooking/:booking_id', bookingController.getBookingSummary);
router.get('/getBookingHistory', bookingController.getBookingHistory);
router.get('/getAllBooking', bookingController.getAllBooking);

router.post('/createBooking', bookingController.createBooking);
router.post('/confirm', bookingController.confirmBooking);
router.post('/cancelBooking/:booking_id', bookingController.cancelBooking);

module.exports = router;
