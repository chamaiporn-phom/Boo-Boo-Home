const db = require("../db");

// GET ALL BOOKING
const getAllBooking = async () => {
    const query = `SELECT * FROM booking`;
    const [bookings] = await db.execute(query);
    return bookings;
}

// CREATE BOOKING
const createBooking = async (pet_id, service_id, pettaxi_id, date, time, totalPrice, status, user_id) => {
    const query = `
        INSERT INTO booking (pet_id, service_id, pettaxi_id, booking_date, booking_time, total_cost, status, user_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const [booking_info] = await db.execute(query, [pet_id, service_id, pettaxi_id, date, time, totalPrice, status, user_id]);
    return booking_info.insertId;
};

// GET BOOKING BY ID
const getBookingById = async (booking_id) => {
    const query = `SELECT * FROM booking WHERE booking_id = ?`;
    const [booking] = await db.execute(query, [booking_id]);
    return booking[0];
}

// GET BOOKING HISTORY BY USER ID
const getBookingByUserID = async (user_id) => {
    const query = `SELECT * FROM booking WHERE user_id = ?`;
    const [bookingHistory] = await db.execute(query, [user_id]);
    return bookingHistory;
}

// CALCULATE SERVICE PRICE
const calculateServicePrice = async (service_name, size) => {
    const query = `SELECT service_id, price FROM services WHERE name = ? AND pet_size = ?`;
    const [service] = await db.execute(query, [service_name, size]);
    if (service.length > 0) {
        return service[0];
    }
    return 0;
};

// CALCULATE PET TAXI
const calculatePetTaxiPrice = async (size) => {
    const query = `SELECT pettaxi_id, price FROM pettaxi WHERE size = ?`;
    const [pettaxi] = await db.execute(query, [size]);
    if (pettaxi.length > 0) {
        return pettaxi[0];
    }
    return 0;
};

// UPDATE STATUS
const updateBookingStatus = async (booking_id, newStatus) => {
    const query = "UPDATE booking SET status = ? WHERE booking_id = ?";
    const [booking] = await db.execute(query, [newStatus, booking_id]);

    if (booking.affectedRows === 0) {
        throw new Error('Booking not found or status update failed');
    }

    return { booking_id, status: newStatus };
};

const getServiceInfo = async (service_id) => {
    const query = `SELECT * FROM services WHERE service_id = ?`;
    const [service_info] = await db.execute(query, [service_id]); 
    return service_info[0];
};

const getPetTaxiInfo = async (pettaxi_id) => {
    const query = ` SELECT * FROM pettaxi WHERE pettaxi_id = ?`;
    const [pettaxi_info] = await db.execute(query, [pettaxi_id]);
    return pettaxi_info[0];
};


module.exports = {
    calculateServicePrice,
    calculatePetTaxiPrice,
    updateBookingStatus,
    getServiceInfo,
    getPetTaxiInfo,
    createBooking,
    getBookingById,
    getBookingByUserID,
    getAllBooking
};