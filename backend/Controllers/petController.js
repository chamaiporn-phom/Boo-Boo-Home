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
        return res.status(401).json({ error: "Please fill in all information!" });
    }

    try {
        let pet_img = req.file ? `/uploads/${req.file.filename}` : null;
        const size = determineSize(parseFloat(weight));

        const pet_id = await petModel.createPetProfile(user_id, name, sex, age, weight, pet_img, size);
        res.status(200).json({ message: "Pet profile created successfully!", pet_id });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// DETERMINE PET SIZE
const determineSize = (weight) => {
    if (weight >= 2 && weight <= 5) {
        return 'XS';
    } else if (weight > 5 && weight <= 10) {
        return 'S';
    } else if (weight > 10 && weight <= 20) {
        return 'M';
    } else if (weight > 20 && weight <= 40) {
        return 'L';
    } else if (weight > 40 && weight <= 60) {
        return 'XL';
    } else if (weight > 60) {
        return 'XXL';
    } else {
        return null;
    }
};

// GET PETs OF CURRENT USER
const getPetOfUser = async (req, res) => {
    const user_id = req.session.userID;
    // console.log(user_id)

    if (!user_id) {
        return res.status(400).json({ error: "You need to be logged in to view your pet profile!" });
    }

    try {
        const pets = await petModel.getPetProfiles(user_id);
        // console.log(pets)

        if (pets.length === 0) {
            return res.status(404).json({ error: "Pet profiles not found!" });
        }

        const petProfiles = pets.map(pet => {
            if (pet.pet_img && !pet.pet_img.startsWith("http")) {
                pet.pet_img = `${req.protocol}://${req.get("host")}${pet.pet_img}`;
            }

            return {
                pet_id: pet.pet_id,
                name: pet.name,
                sex: pet.sex,
                age: pet.age,
                weight: pet.weight,
                pet_img: pet.pet_img,
                size: pet.size
            };
        });

        res.status(200).json({ petProfiles });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

// GET PET INFO WHILE SELECTED
const getPetInfo = async (req, res) => {
    const pet_id = req.params.pet_id;

    if (!pet_id) {
        return res.status(400).json({ error: "Pet ID is required to get information!" });
    }

    try {
        const pet = await petModel.getPetInfo(pet_id);

        if (!pet) {
            return res.status(404).json({ error: "Pet profile not found!" });
        }

        if (pet.pet_img && !pet.pet_img.startsWith("http")) {
            pet.pet_img = `${req.protocol}://${req.get("host")}${pet.pet_img}`;
        }

        res.status(200).json(pet);

    }catch(error) {
        res.status(500).json({ error: error.message });
    }
}

// UPDATE PET INFO
const updatePetInfo = async (req, res) => {
    const { name, sex, age, weight } = req.body;
    const pet_id = req.params.pet_id;
    // console.log('body', req.body)
    // console.log('file', req.file)

    if (!pet_id) {
        return res.status(400).json({ error: "Pet ID is required to update the information!" });
    }

    try {
        const pet = await petModel.getPetInfo(pet_id);
        // console.log('pet', pet)

        if (!pet) {
            return res.status(404).json({ error: "Pet not found!" });
        }

        let pet_img = pet.pet_img;
        if (req.file) {
            pet_img = `/uploads/${req.file.filename}`;
        }

        const size = determineSize(parseFloat(weight));
        // console.log(size);

        const updatedPet = await petModel.updatePet(pet_id, {
            name: name,
            sex: sex,  
            age: age,    
            weight: weight,
            size: size,
            pet_img
        });
        // console.log('update', updatedPet)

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
    getPetOfUser,
    getPetInfo,
    updatePetInfo,
    determineSize
};