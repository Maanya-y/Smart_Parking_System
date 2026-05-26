const express = require("express")

const router = express.Router()

const {
    createSlot, getSlots,
    getAvailableSlots
} = require("../controllers/slotController")

// CREATE SLOT
router.post("/", createSlot)

// GET ALL SLOTS
router.get("/", getSlots)

// GET AVAILABLE SLOTS
router.get("/available", getAvailableSlots)
// const {getAvailableSlots} = require("../controllers/slotController")

module.exports = router