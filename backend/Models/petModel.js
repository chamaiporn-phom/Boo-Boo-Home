const db = require("../db");
const userModel = require("../Models/userModel");
const userController = require("../Controllers/userController");

// CREATE NEW PET
const createPetProfile = async (user_id, name, sex, age, weight, pet_img, size) => {
    const query = `
        INSERT INTO pets (name, sex, age, weight, pet_img, user_id, size)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const [pet_info] = await db.execute(query, [name, sex, age, weight, pet_img, user_id, size]);
    return pet_info.insertId;
};

// GET ALL PETs OF CURRENT USER
const getPetProfiles = async (user_id) => {
    const [pets] = await db.query('SELECT * FROM pets WHERE user_id = ?', [user_id]);
    return pets;
};

// GET PET INFO WHILE SELECTED
const getPetInfo = async (pet_id) => {
    const [pet] = await db.query('SELECT * FROM pets WHERE pet_id = ?', [pet_id]);
    return pet[0];
}

// UPDATE PET INFO
const updatePet = async (pet_id, updateData) => {
    const { name, sex, age, weight, size, pet_img } = updateData;

    const pet = await getPetInfo(pet_id);
    // console.log(pet)
    const updatedName = name || pet.name;
    const updatedSex = sex || pet.sex;
    const updatedAge = age || pet.age;
    const updatedWeight = weight || pet.weight;
    const updatedPetImg = pet_img || pet.pet_img;
    const updatedSize = size || pet.size;

    const query = `UPDATE pets SET name = ?, sex = ?, age = ?, weight = ?, size = ?, pet_img = ? 
                   WHERE pet_id = ?`;
    // console.log([updatedName, updatedSex, updatedAge, updatedWeight, updatedPetImg, pet_id])
    const [pet_info] = await db.execute(query, [updatedName, updatedSex, updatedAge, updatedWeight, updatedSize, updatedPetImg, pet_id]);

    if (pet_info.affectedRows === 0) {
        return null;
    }

    return {
        pet_id,
        name: updatedName,
        sex: updatedSex,
        age: updatedAge,
        weight: updatedWeight,
        pet_img: updatedPetImg,
        size: updatedSize
    };
};

module.exports = {
    createPetProfile, 
    getPetInfo, 
    getPetProfiles, 
    updatePet
};