const express = require('express');
const router = express.Router();
const Asset = require('../models/asset');

router.post('/', async (req, res) => {
    const { name, base, quantity } = req.body;

    const asset = await Asset.findOne({ name, base });

    if (!asset || asset.quantity < quantity) {
        return res.send("Not enough stock");
    }

    asset.quantity -= quantity;
    await asset.save();

    res.send("Assigned");
});

module.exports = router;