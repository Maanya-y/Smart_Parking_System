const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    slot: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Slot"
    },


    BookingDate: {
        type: String,
        required: true
    },

    startTime: {
        type: String,
        required: true
    },

    endTime: {
        type: String,
        required: true
    },

    customerName: {

    type: String,

    required: true
},

phoneNumber: {

    type: String,

    required: true
},

vehicleNumber: {

    type: String,

    required: true
},

paymentMethod: {

    type: String,

    required: true
},

paymentStatus: {

    type: String,

    default: "Pending"
}
},

    {

    timestamps: true
    

})

module.exports = mongoose.model("Booking", bookingSchema)