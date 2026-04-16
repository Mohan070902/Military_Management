const express = require('express');
const router = express.Router();
const Asset = require('../models/asset');

router.post('/', async (req, res) => {
    const { name, fromBase, toBase, quantity } = req.body;

    const from = await Asset.findOne({ name, base: fromBase });
    if (!from || from.quantity < quantity) {
        return res.send("Not enough stock");
    }

    from.quantity -= quantity;
    await from.save();

    let to = await Asset.findOne({ name, base: toBase });

    if (to) {
        to.quantity += Number(quantity);
    } else {
        to = new Asset({ name, quantity, base: toBase });
    }

    await to.save();

    res.send("Transfer done");
});

module.exports = router;