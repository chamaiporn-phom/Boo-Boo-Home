const express = require("express");
const router = express.Router();
const petController = require("../Controllers/petController");
const multer = require("multer");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });

router.get('/getPetOfUser', petController.getPetOfUser);
router.get('/getPetInfo/:pet_id', petController.getPetInfo);

router.post('/createPetProfile', upload.single("pet_img"), petController.createPetProfile);

router.put('/updatePetInfo/:pet_id', upload.single("pet_img"), petController.updatePetInfo);

module.exports = router;