const express = require("express");
const router = express.Router();
const petController = require("../Controllers/petController");
const authMiddleware = require('../authMiddleware');

router.get('/getPetProfiles', petController.getPetProfiles);
router.get('/getPets', petController.getPets)

router.post('/createPetProfile', petController.createPetProfile);

module.exports = router;