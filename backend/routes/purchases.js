const express = require('express');
const router = express.Router();
const Asset = require('../models/asset');

// 🟢 Add / Update Purchase
router.post('/', async (req, res) => {
    try {
        const { name, quantity, base } = req.body;

        let asset = await Asset.findOne({ name, base });

        if (asset) {
            asset.quantity += Number(quantity);
        } else {
            asset = new Asset({
                name,
                quantity: Number(quantity),
                base
            });
        }

        const savedAsset = await asset.save();
        res.status(200).json(savedAsset);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error", error });
    }
});

// 🟡 Test route (IMPORTANT for debugging 404)
router.get('/', (req, res) => {
    res.send("Purchase route working");
});

router.post('/', (req, res) => {
    res.json({ message: "POST working" });
});

module.exports = router;