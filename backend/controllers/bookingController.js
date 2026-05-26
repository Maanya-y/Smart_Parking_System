const Booking = require("../models/Booking")
const Slot = require("../models/Slot")



exports.bookSlot = async (req, res) => {
    console.log(req.user)
    try {

        console.log(req.body)

        const slot = await Slot.findById(
            req.body.slotId
        )

        if (!slot) {

            return res.status(404).json({
                message: "Slot not found"
            })
        }
        


        console.log("CREATING BOOKING")
        const booking = await Booking.create({

            user: req.user._id,

            slot: slot._id,

            BookingDate: req.body.BookingDate,

            startTime: req.body.startTime,

            endTime: req.body.endTime,
            
            customerName: req.body.customerName,

            phoneNumber: req.body.phoneNumber,

            vehicleNumber: req.body.vehicleNumber,

            paymentMethod: req.body.paymentMethod,
        })
        console.log("BOOKING CREATED")
        console.log(booking)

        res.json(booking)

    }
    catch (error) {
        console.log("BOOKING ERROR:")
        console.log(error)

        res.status(500).json({
            message: error.message
        })
    }
}

    

exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate('slot');
        res.json(bookings)
    } catch (error) {
        res.status(500).json({ message: 'Could not fetch bookings', error: error.message })
    }
}

exports.cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        const slot = await Slot.findById(booking.slot);
        console.log(slot)
        slot.isBooked = false;
        await slot.save();

        await Booking.deleteOne({ _id: req.params.bookingId });

        res.json({ message: 'Booking cancelled successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Could not cancel booking', error: error.message });
    }
}
