const db = require("../db");
const userModel = require("../Models/userModel");
const userController = require("../Controller/userController");

const createPetProfile = async (user_id, pet_name, pet_sex, pet_age, pet_weight, pet_img) => {
    try {
        const query = `
            INSERT INTO pets (user_id, pet_name, pet_sex, pet_age, pet_weight, pet_img)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const [result] = await db.execute(query, [user_id, pet_name, pet_sex, pet_age, pet_weight, pet_img]);
        return result.insertId;
    } catch (error) {
        throw new Error("An error occurred while creating the pet profile.");
    }
};

const getPetProfiles = async (user_id) => {
    try {
        const query = `SELECT * FROM pets WHERE user_id = ?`;
        const [rows] = await db.execute(query, [user_id]);
        return rows;
    } catch (error) {
        throw new Error("An error occurred while fetching pet profiles.");
    }
};

module.exports = {
    createPetProfile,
    getPetProfiles
};