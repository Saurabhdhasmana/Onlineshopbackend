const express = require('express');
const colorRoute = express.Router();
const { createColorController, addColorController, deleteColorController, updateColorControlller, deleteMultiColorController, getSingleColor, statusChangeController } = require('../../controller/colorController');

colorRoute.post("/create", createColorController);
colorRoute.post("/add", addColorController);
colorRoute.delete("/delete/:id", deleteColorController);
colorRoute.put("/update/:id", updateColorControlller);
colorRoute.get('/edit/:id', getSingleColor)
colorRoute.post("/multi-delete", deleteMultiColorController);
colorRoute.post('/status-change', statusChangeController);

module.exports = colorRoute;