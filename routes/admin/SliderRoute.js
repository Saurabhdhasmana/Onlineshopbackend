const express = require('express');
const { createSliderController, addsliderController, editController, slidermultiDelete, changeStatus, updateController } = require('../../controller/sliderController');
let SliderRoute = express();
const multer = require('multer')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/slider')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + file.originalname)
    }
})

const upload = multer({ storage: storage })

SliderRoute.post('/create', upload.single('sliderImage'), createSliderController);
SliderRoute.get('/add', addsliderController);
SliderRoute.get('/edit/:id', editController);
SliderRoute.put('/update/:id', upload.single('sliderImage'), updateController);
SliderRoute.post('/multi-delete', slidermultiDelete);
SliderRoute.post('/change-status', changeStatus);

module.exports = SliderRoute;