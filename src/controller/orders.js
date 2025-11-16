const express   = require('express');
const orderRouter    = express.Router();
const Order     = require('../models/orderslists');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');

orderRouter.use(express.json());
orderRouter.use(cookieParser());

// Create a new order

orderRouter.post('/create', async (req, res) => {
    try {

        const token = req.cookies.token;

        if (!token) {
            return res.status(401).send({ message: "Unauthorized: No token provided" });
        }
        const decoded = jwt.verify(token, 'SecretKey');
        req.body.userId = decoded.id;
        
        const newOrder = new Order(req.body);
        if (!newOrder.verification(newOrder)) {
            return res.status(400).json({ message: "Invalid order data please fill all required fields" });
        }
        const savedOrder = await newOrder.save();
        res.status(201).json({message :"order placed successfully", order: savedOrder});
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = orderRouter;