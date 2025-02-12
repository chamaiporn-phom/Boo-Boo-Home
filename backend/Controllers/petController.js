const petModel = require("../Models/petModel");
const fs = require('fs');
const path = require('path');

// CREATE PET PROFILE BY USER
const createPetProfile = async (req, res) => {
    const { name, sex, age, weight } = req.body;
    const user_id = req.session.userID;

    if (!user_id) {
        return res.status(400).json({ error: "You need to be logged in to create a pet profile!" });
    }

    if (!name || !sex || !age || !weight) {
        return res.status(400).json({ error: "Please fill in all information!" });
    }

    try {
        let pet_img = null;
        if (req.file) {
            pet_img = fs.readFileSync(path.join(__dirname, '..', 'uploads', req.file.filename));
        }

        const pet_id = await petModel.createPetProfile(user_id, name, sex, age, weight, pet_img);
        res.status(200).json({ message: "Pet profile created successfully!", pet_id });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// GET PETs OF CURRENT USER
const getPetProfiles = async (req, res) => {
    const user_id = req.session.userID;

    if (!user_id) {
        return res.status(400).json({ error: "You need to be logged in to view your pet profile!" });
    }

    try {
        const pets = await petModel.getPetProfiles(user_id);

        if (pets.length === 0) {
            return res.status(404).json({ error: "No pet profiles found!" });
        }

        const petProfiles = pets.map(pet => ({
            pet_id: pet.pet_id,
            name: pet.name,
            sex: pet.sex,
            age: pet.age,
            weight: pet.weight,
            pet_img: pet.pet_img
        }));
        res.status(200).json({ petProfiles });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// GET ALL PETs IN DB
const getPets = async (req, res) => {
    try {
        const pets = await petModel.getAllPets();
        res.json(pets);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// UPDATE PET INFO
const updatePetInfo = async (req, res) => {
    const { name, sex, age, weight } = req.body;
    const pet_id = req.params.pet_id;

    if (!pet_id) {
        return res.status(400).json({ error: "Pet ID is required to update the information!" });
    }

    try {
        let pet_img = null;
        if (req.file) {
            pet_img = fs.readFileSync(path.join(__dirname, '..', 'uploads', req.file.filename));
        }

        const updatedPet = await petModel.updatePet(pet_id, {
            name,
            sex,
            age,
            weight,
            pet_img
        });

        if (!updatedPet) {
            return res.status(404).json({ error: "Pet not found!" });
        }

        res.status(200).json({ message: "Pet information updated successfully!", pet: updatedPet });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    createPetProfile,
    getPetProfiles,
    getPets,
    updatePetInfo
};