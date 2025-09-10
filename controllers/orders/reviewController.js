const { usersData } = require('../../models/users');
const {Orders} = require('../../models/order');
const { SendEmailToUser } = require('../../utils/mailSender');

const reviewOrder = async (req, res) => { 
    try {
        const {orderId} = req.params;
        const {email,stars,description} = req.body;
        if (!email || !stars || !description) {
            return res.json({ message: "All inputs are required"})
        }
        if (!Number.isInteger(stars) || stars < 1 || stars > 5) {
            return res. json({message: "Stars must be between 1 and 5"})
        }
        const user = await usersData.findOne({ email });
        if (!user) {
        return res.status(400).json({ message: "User not found" })
        }
        const order = await Orders.findById(orderId);
        if (!order) {
        return res.json({message: "Order not found"})
        }

        newOrder = new Orders ({
            stars,
            description
        })
        await newOrder.save();

        if (stars <= 2) {
            await SendEmailToUser(email, "We're sorry", "We will work to improve our service.")
        } else if (stars === 3) {
            await SendEmailToUser(email, "Thanks We appreciate your feedback.")
        } else {
            await SendEmailToUser(email,"Thanks for your great review!")
        }
        return res.json({ message: "Review saved successfully", order });
    }
    catch(err) {
        return res.status(500).json({ message: error.message })
    }
}

module.exports = {reviewOrder}