const bookingModel = require("../Models/bookingModel");
const petModel = require("../Models/petModel");
const userModel = require("../Models/userModel");
const notificationModel = require("../Models/notificationModel");

// CREATE BOOKING
const createBooking = async (req, res) => {
    const { pet_id, service_name, pet_taxi, date, time } = req.body;
    const user_id = req.session.userID;
    // console.log(req.body)

    if (!user_id || !pet_id || !service_name || !date || !time) {
        return res.status(400).json({ error: "Missing required fields!" });
    }

    try {
        const pet = await petModel.getPetInfo(pet_id);
        const pet_size = pet.size;
        // console.log(pet_size);

        let totalPrice = 0;
        let service_info = null;

        if (service_name === 'ฝึกสุนัข') {
            totalPrice += 1200;
        } else {
            service_info = await bookingModel.calculateServicePrice(service_name, pet_size);
            // console.log(service_info);
            if (service_info !== 0) {
                totalPrice += service_info.price;
            }
        }

        let pettaxi_info = { price: 0 };
        if (pet_taxi) {
            pettaxi_info = await bookingModel.calculatePetTaxiPrice(pet_size);
            totalPrice += pettaxi_info.price;
        }
        // console.log(pettaxi_info);

        const status = 0;
        const formattedDate = new Date(date).toISOString().split('T')[0]; 
        const totalCost = Math.floor(totalPrice);

        const booking = await bookingModel.createBooking(
            pet_id,
            service_info ? service_info.service_id : null,
            pettaxi_info.pettaxi_id || null,
            formattedDate,
            time, 
            totalCost, 
            status, 
            user_id
        );

        res.status(200).json({ message: "Booking created successfully!", booking });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


// BOOKING SUMMARY
const getBookingSummary = async (req, res) => {
    const booking_id = req.params.booking_id;

    try {
        const booking = await bookingModel.getBookingById(booking_id);
        if (!booking) {
            return res.status(404).json({ error: "Booking not found!" });
        }

        const service_info = await bookingModel.getServiceInfo(booking.service_id);
        const pet_info = await petModel.getPetInfo(booking.pet_id);

        let pettaxi_info = null;
        if (booking.pettaxi_id) {
            pettaxi_info = await bookingModel.getPetTaxiInfo(booking.pettaxi_id);
            pettaxi_name = pettaxi_info.name;
        } else {
            pettaxi_name = '-';
        }

        res.status(200).json({
            booking_id: booking.booking_id,
            pet_name: service_info.name,
            pet_img: service_info.pet_img,
            service_name: pettaxi_name,
            date: formatDate(booking.booking_date),
            time: booking.booking_datetime,
            pet_name: pet_info.name,
            status: booking.status,
            total_price: booking.total_cost,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// COMFIRMED BOOKING
const confirmBooking = async (req, res) => {
    const { booking_id } = req.body;

    try {
        const updatedBooking = await bookingModel.updateBookingStatus(booking_id, 1);
        const bookDetail = await bookingModel.getBookingById(booking_id)
        const petDetail = await petModel.getPetInfo(bookDetail.pet_id)

        if (!updatedBooking) {
            return res.status(404).json({ error: "Booking not found!" });
        }

        const message = `Your booking for ${petDetail.name} has been confirmed.`;
        await notificationModel.createNotification(bookDetail.user_id, message, bookDetail.user_id)

        res.status(200).json({ message: "Booking confirmed successfully!", updatedBooking });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// FORMAT DATE
const formatDate = (date) => {
    // console.log(date);

    const monthNames = [
        "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", 
        "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
    ];

    const d = new Date(date);

    const day = d.getDate(); 
    const month = monthNames[d.getMonth()];
    const year = d.getFullYear(); 

    return `${day} ${month} ${year}`;
};


module.exports = {
    createBooking,
    getBookingSummary,
    confirmBooking,
    formatDate
};