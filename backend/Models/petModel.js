const db = require("../db");
const userModel = require("../Models/userModel");
const userController = require("../Controllers/userController");

// CREATE NEW PET
const createPetProfile = async (user_id, name, sex, age, weight, pet_img) => {
    try {
        const query = `
            INSERT INTO pets (name, sex, age, weight, pet_img, user_id)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await db.execute(query, [name, sex, age, weight, pet_img, user_id]);
        return result.insertId;
    } catch (error) {
        throw new Error(`Error : ${error.message}`);
    }
};

// GET ALL PETs OF CURRENT USER
const getPetProfiles = async (user_id) => {
    try {
        const query = `SELECT * FROM pets WHERE user_id = ?`;
        const [rows] = await db.execute(query, [user_id]);
        return rows;
    } catch (error) {
        throw new Error(`Error : ${error.message}`);
    }
};

// GET ALL PETs
const getAllPets = async () => {
    const [pets] = await db.execute("SELECT pet_id, name, sex, age, weight, pet_img, user_id FROM pets");
    return pets;
};

// UPDATE PET INFO
const updatePet = async (pet_id, updateData) => {
    try {
        const { name, sex, age, weight, pet_img } = updateData;

        const query = `
            UPDATE pets
            SET 
                name = IFNULL(?, name),
                sex = IFNULL(?, sex),
                age = IFNULL(?, age),
                weight = IFNULL(?, weight),
                pet_img = IFNULL(?, pet_img)
            WHERE pet_id = ?
        `;

        const [rows] = await db.execute(query, [name, sex, age, weight, pet_img, pet_id]);

        if (rows.affectedRows === 0) {
            return null;
        }

        return {
            pet_id,
            name,
            sex,
            age,
            weight,
            pet_img
        };
    } catch (error) {
        throw new Error(`Error : ${error.message}`);
    }
};

module.exports = {
    createPetProfile,
    getPetProfiles,
    getAllPets,
    updatePet
};