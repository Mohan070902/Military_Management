const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 IMPORT ROUTES
const purchaseRoutes = require('./routes/purchases');
const transferRoutes = require('./routes/transfers');
const assignmentRoutes = require('./routes/assignments');

// 🔥 REGISTER ROUTES (THIS WAS MISSING)
app.use('/api/purchases', purchaseRoutes);
app.use('/api/transfers', transferRoutes);
app.use('/api/assignments', assignmentRoutes);

// Test route
app.get('/', (req, res) => {
    res.send("API Running");
});

// MongoDB
mongoose.connect('mongodb+srv://mohankholi7902_db_user:Mohan%407902@cluster0.g5xd2tt.mongodb.net/militaryDB')
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});