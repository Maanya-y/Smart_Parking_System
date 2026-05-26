const dotenv = require("dotenv")
dotenv.config()

const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const paymentRoutes = require("./routes/paymentRoutes")



const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected"))

app.use("/api/auth", require("./routes/authRoutes"))
app.use("/api/slots", require("./routes/slotRoutes"))
app.use("/api/bookings", require("./routes/bookingRoutes"))
app.use(
    "/api/payment",
    paymentRoutes
)

app.listen(5000, () => {
    console.log("Server Running")
})