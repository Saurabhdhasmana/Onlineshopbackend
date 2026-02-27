const express = require('express');
const { createsubsubCategoryController, categoryController, subcategoryController, addsubsubcategoryController, getsingleDataController, getSubcategoryId, updatesubsubCategory, changeStatus, multiDelete } = require('../../controller/subsubcategoryController');
const subsubCategoryRoute = express();
const multer = require('multer')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/subsubcategory')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + file.originalname)
    }
})

const upload = multer({ storage: storage })

subsubCategoryRoute.post('/create', upload.single('subsubCategoryImage'), createsubsubCategoryController);
subsubCategoryRoute.get('/category', categoryController);
subsubCategoryRoute.get('/parent-category/:id', subcategoryController);
subsubCategoryRoute.post('/add', addsubsubcategoryController);
subsubCategoryRoute.get('/edit/:id', getsingleDataController);
subsubCategoryRoute.get('/subcategory/:id', getSubcategoryId);
subsubCategoryRoute.put('/update/:id', upload.single('subsubCategoryImage'), updatesubsubCategory)
subsubCategoryRoute.put('/status-change', changeStatus);
subsubCategoryRoute.put('/multi-delete', multiDelete);


module.exports = subsubCategoryRoute;

