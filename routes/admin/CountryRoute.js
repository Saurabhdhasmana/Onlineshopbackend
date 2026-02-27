const express = require('express');
const { createCountryController, viewCountryController, deleteCountryController, updateCountryController, deleteManyCountryController, statusChanged, getSingleData } = require('../../controller/countryController')
let countryRoute = express.Router();

countryRoute.post('/create', createCountryController);
countryRoute.get('/view', viewCountryController);
countryRoute.delete('/delete/:id', deleteCountryController);
countryRoute.put('/update/:id', updateCountryController);
countryRoute.post('/multi-delete', deleteManyCountryController);
countryRoute.post('/change-status', statusChanged);
countryRoute.get('/edit/:id', getSingleData);

module.exports = countryRoute;