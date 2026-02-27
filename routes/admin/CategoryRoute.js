const express = require('express');
const { createCategoryController, addCategoryController, singleCategory, updateCategory, multideleteController, changeStatus } = require('../../controller/categoryController');
const categoryRoute = express.Router();
const multer = require('multer')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/category')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + file.originalname)
    }
})

const upload = multer({ storage: storage })

categoryRoute.post("/create", upload.single('categoryImage'), createCategoryController);
categoryRoute.post('/add', addCategoryController);
categoryRoute.get('/get-single/:id', singleCategory);
categoryRoute.put('/edit/:id', upload.single('categoryImage'), updateCategory);
categoryRoute.post('/multi-delete', multideleteController);
categoryRoute.put('/change-status', changeStatus);

module.exports = categoryRoute
// categoryRoute.get("/add",);