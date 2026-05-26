const Slot = require("../models/Slot")
const Booking = require("../models/Booking")

exports.createSlot = async (req, res) => {

    const slot = await Slot.create({
        slotNumber: req.body.slotNumber
    })

    res.json(slot)
}

exports.getSlots = async (req, res) => {

    const slots = await Slot.find()

    res.json(slots)
}

exports.getAvailableSlots = async (req, res) => {

    try {

        const {

            BookingDate,

            startTime,

            endTime

        } = req.query

        // FIND BOOKINGS FOR SAME DATE

        const bookings = await Booking.find({

            BookingDate
        })

        // FIND CONFLICTING SLOT IDS

        const occupiedSlotIds = bookings
            .filter((booking) => {

                return (

                    startTime < booking.endTime &&

                    endTime > booking.startTime
                )
            })

            .map((booking) =>
                booking.slot.toString()
            )

        // FIND AVAILABLE SLOTS

        const availableSlots = await Slot.find({

            _id: {

                $nin: occupiedSlotIds
            }
        })

        res.json(availableSlots)

    } catch (error) {

        console.log(error)

        res.status(500).json({

            message: error.message
        })
    }
}