const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// මෙතනට ඔයාගේ MongoDB Link එක දාන්න (නැත්නම් .env එකේ දාන්න)
const uri = process.env.MONGODB_URI || "mongodb+srv://admin:admin1234@labtest.f7dem59.mongodb.net/?appName=Labtest";

mongoose.connect(uri).then(() => console.log("MongoDB Connected!"));

// Sample Schema (මෙන්න මේක තමයි හෙට වෙනස් කරන්න වෙන්නේ)
const ItemSchema = new mongoose.Schema({
    name: String,
    qty: Number
});
const Item = mongoose.model('Item', ItemSchema);

app.get('/items', async (req, res) => {
    const items = await Item.find();
    res.json(items);
});

app.listen(5000, () => console.log("Server running on port 5000"));