const express = require('express');
const { createProductController, parentCategory, subcategoryId, subsubcategoryId, Productmaterial, Productcolor, addProduct, editProduct, getSingleId } = require('../../controller/productController');
const productRoute = express();
const multer = require('multer')

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/product')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + file.originalname)
    }
})

const upload = multer({ storage: storage })

productRoute.post('/create',
    upload.fields([{ name: 'productImage', maxCount: 1 },
    {
        name: 'productGallery',
        maxCount: 10
    }]),
    createProductController);
productRoute.get('/category/add', parentCategory);
productRoute.get('/subcategory/:categoryId', subcategoryId);
productRoute.get('/subsubcategory/:subcatId', subsubcategoryId);
productRoute.get('/material', Productmaterial);
productRoute.get('/color', Productcolor);
// productRoute.get('/add', addProduct);
productRoute.get('/add', addProduct);
productRoute.get('/singleProduct/:id', getSingleId);
productRoute.put('/update/:id',
    upload.fields([{ name: 'productImage', maxCount: 1 }, { name: 'productGallery', maxCount: 10 }]),
    editProduct);

module.exports = productRoute;