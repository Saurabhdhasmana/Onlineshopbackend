const express = require('express');
const { createController, addwhychooseController, singlewhychooseeditController, whychooseupdateController } = require('../../controller/whyChooseus');
const whychooseRoute = express();
const multer = require('multer');


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/whychooseus');
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + file.originalname)
    }
})

const upload = multer({ storage: storage })

whychooseRoute.post('/create', upload.single('whychooseImage'), createController);
whychooseRoute.get('/add', addwhychooseController);
whychooseRoute.get('/edit/:id', singlewhychooseeditController);
whychooseRoute.put('/update/:id', upload.single('whychooseImage'), whychooseupdateController);

module.exports = whychooseRoute;