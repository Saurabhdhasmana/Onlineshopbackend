const express = require('express');
const adminRoute = require('./routes/admin/AdminRoute');
const mongoose = require('mongoose');
const app = express();
require('dotenv').config()
var cors = require('cors')

app.use(express.json());
app.use(cors());

app.use("/admin", adminRoute);
app.use('/uploads/category', express.static('uploads/category'));
app.use('/uploads/subcategory', express.static('uploads/subcategory'));
app.use('/uploads/subsubcategory', express.static('uploads/subsubcategory'));
app.use('/uploads/slider', express.static('uploads/slider'));
app.use('/uploads/whychooseus', express.static('uploads/whychooseus'));
app.use('/uploads/product', express.static('uploads/product'));

app.listen(8000, async () => {
  mongoose.connect("mongodb://127.0.0.1:27017/furnitureShop")
    .then(() => {
      app.listen(8000, () => {
        console.log(`Server is running on port 8000`);
      });
    })
    .catch(err => {
      console.log("DB connection failed", err);
    });
});