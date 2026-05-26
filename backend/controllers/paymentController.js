const Razorpay = require("razorpay")

const razorpay = new Razorpay({

    key_id: process.env.RAZORPAY_KEY_ID,

    key_secret: process.env.RAZORPAY_KEY_SECRET
})

exports.createOrder = async (req, res) => {

    try {

        const options = {

            amount: 100 * 100,

            currency: "INR",

            receipt: "receipt_order"
        }

        const order = await razorpay.orders.create(
            options
        )

        res.json(order)

    } catch (error) {

        console.log(error)

        res.status(500).json({

            message: error.message
        })
    }
}