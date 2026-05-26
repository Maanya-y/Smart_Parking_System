const express = require("express")

const router = express.Router()



const {
    bookSlot,getMyBookings,cancelBooking
} = require("../controllers/bookingController")

const authMiddleware = require("../middleware/authMiddleware")

router.post(
    "/book",
    authMiddleware,
    bookSlot
)
router.get(
    "/MyBookings",
    authMiddleware,
    getMyBookings
)
router.delete(
    "/cancel/:bookingId",
    authMiddleware,
    cancelBooking
)

module.exports = router