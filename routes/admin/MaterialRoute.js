const express = require('express');
const { creatematerialController, addmaterialController, deleteMaterialController, updateMaterialController, multiDeleteMaterialController, getSingleMaterialData, changeStatus } = require('../../controller/MaterialController');
const materialRoute = express.Router();

materialRoute.post("/create", creatematerialController);

materialRoute.post("/add", addmaterialController);

materialRoute.delete("/delete/:id", deleteMaterialController);

materialRoute.put("/update/:id", updateMaterialController);

materialRoute.post("/multi-delete", multiDeleteMaterialController);

materialRoute.get('/edit/:id', getSingleMaterialData);

materialRoute.post('/change-status', changeStatus);

module.exports = materialRoute;
