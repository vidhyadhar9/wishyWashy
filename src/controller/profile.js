const express = require('express');
const profileRouter = express.Router();
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const Orders = require('../models/orderslists');
const User = require('../models/user');

profileRouter.use(express.json());
profileRouter.use(cookieParser());

// Get user profile route
profileRouter.get('/profile', async (req, res) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).send({ message: "Unauthorized: No token provided" });
    }

    try {
        const decoded = jwt.verify(token, 'SecretKey');
        const user = await User.findById(decoded.id).select('-password'); // Exclude password

        if (!user) {
            return res.status(404).send({ message: "User not found" });
        }

        return res.status(200).send({ data: user });
    } catch (err) {
        return res.status(401).send({ message: "Unauthorized: Invalid token" });
    }
});



profileRouter.get('/placedOrders', async (req, res) => {
    // Placeholder for future implementation
    //orderslists which contains no of pieces , total amount , date , status
    //it supposed to called using the email id first we need to fecth the email from the user details useing token and then we have to fetch the orders using that email id
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).send({ message: "Unauthorized: No token provided" });
    }
    try{
        const decoded = jwt.verify(token, 'SecretKey');
        const ordersLists = await Orders.find({userId: decoded.id}).select({'-userId':0,
            '__v':0,
            '_id':0,
            'orders._id':0
        })
        //eleminate the userId field from the ordersLists

    return res.status(200).send({ message: "Placed orders are!" ,payload: ordersLists});
    }catch(err){
        return res.status(500).send({ message: "Error fetching placed orders", error: err.message });
    }
});



module.exports = profileRouter;