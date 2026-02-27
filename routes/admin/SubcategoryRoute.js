const express = require('express');
const { createSubCategoryController, addsubcategoryController, parentCategoryController, changeStatus, editsubCategory, updatesubCategory, deletesubCategory } = require('../../controller/subcategoryController');
const subcategoryRoute = express.Router();
const multer = require('multer')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/subcategory')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + file.originalname)
    }
})

const upload = multer({ storage: storage })

subcategoryRoute.post("/create", upload.single("subcategoryImage"), createSubCategoryController)
subcategoryRoute.post("/add", addsubcategoryController);
subcategoryRoute.get("/edit/:id", editsubCategory);
subcategoryRoute.get("/parent-category", parentCategoryController);
subcategoryRoute.post("/change-status", changeStatus);
subcategoryRoute.put("/update-subcategory/:id", upload.single("subcategoryImage"), updatesubCategory);
subcategoryRoute.post("/delete", deletesubCategory);

module.exports = subcategoryRoute;