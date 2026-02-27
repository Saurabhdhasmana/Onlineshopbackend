const categoryModel = require("../models/categoryModel");
const colorModel = require("../models/colorModel");
const materialModel = require("../models/materialModel");
const productModel = require("../models/productModel");
const Subcategory = require("../models/subcategoryModel");
const subsubCategoryModel = require("../models/subsubcategoryModel");

const createProductController = async (req, res) => {
    let obj = { ...req.body };
    // console.log(obj);
    console.log("files", req.files);


    if (req.files) {
        if (req.files['productImage']) {
            obj['productImage'] = req.files['productImage'][0].filename
        }
        if (req.files['productGallery']) {
            obj['productGallery'] = []
            req.files['productGallery'].forEach((user) => {
                console.log(user.filename)
                obj['productGallery'].push(user.filename);
            })
        }
    }

    console.log("object is", obj);

    try {

        let productData = productModel(obj);
        let data = await productData.save();

        if (data) {
            res.send({
                _status: true,
                _message: "Product created successfully",
                data,
                path: process.env.PRODUCT_UPLOAD_URL
            })
        }
    } catch (err) {
        let data = [];
        let obj = {}
        for (let key in err.errors) {
            console.log(err.errors[key].message);
            obj[key] = err.errors[key].message
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            data
        })
    }
}

const parentCategory = async (req, res) => {
    let filter = {
        isDeleted: false
    }
    try {
        let categoryData = await categoryModel.find(filter).select('categoryName');
        if (categoryData) {
            res.send({
                _status: true,
                _message: "Product Data found",
                categoryData
            })
        }
    }
    catch (err) {
        res.send({
            _status: false,
            _message: "Product Not found",
            err: err.message
        })
    }
}

const subcategoryId = async (req, res) => {

    let { categoryId } = req.params;

    let filter = {
        "parentCategory": categoryId,
        "isDeleted": false
    }
    try {
        let subCategoryData = await Subcategory.find(filter).select('subcategoryName');
        if (subCategoryData) {
            res.send({
                _status: true,
                _message: "Subcategory Found",
                subCategoryData
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Subcategory not Found",
            err: err.message
        })
    }
}

const subsubcategoryId = async (req, res) => {

    let { subcatId } = req.params;

    let filter = {
        isDeleted: false,
        subCategoryId: subcatId
    }

    try {
        let data = await subsubCategoryModel.find(filter).select('subsubCategoryName');
        if (data) {
            res.send({
                _status: true,
                _message: "SubcatId found",
                data
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Subcategory found"
        })
    }
}

const Productmaterial = async (req, res) => {

    let filter = {
        isDeleted: false
    }

    try {
        let materialData = await materialModel.find(filter).select('materialName');
        if (materialData) {
            res.send({
                _status: true,
                _message: "Material found",
                materialData
            })
        }
    }
    catch (err) {
        res.send({
            _status: false,
            _message: "Material not found",
            err: err.message
        })
    }

}

const Productcolor = async (req, res) => {
    let filter = {
        isDeleted: false
    }

    try {
        let data = await colorModel.find(filter).select('colorName');
        if (data) {
            res.send({
                _status: true,
                _message: "Product color created successfully",
                data
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Product color is not created sucessfully",
            err: err.message
        })
    }
}

const addProduct = async (req, res) => {

    let filter = {
        isDeleted: false
    }

    try {
        let data = await productModel.find(filter)
            .populate('parentCategory', 'categoryName')
            .populate('subCategoryId', 'subcategoryName')
            .populate('subsubCategoryId', 'subsubCategoryName')

        if (data) {
            res.send({
                _status: true,
                _message: "Product found sucessfully",
                data,
                path: process.env.PRODUCT_UPLOAD_URL
            })
        }
    }
    catch (err) {
        res.send({
            _status: false,
            _message: "Product not found"
        })
    }

}

let getSingleId = async (req, res) => {
    let { id } = req.params;
    try {
        let getSingleProduct = await productModel.findOne({ _id: id });

        if (getSingleProduct) {
            res.send({
                _status: true,
                _message: "Singel Product found",
                getSingleProduct,
                path: process.env.PRODUCT_UPLOAD_URL
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Single product not found",
            err: err.message
        })
    }

}

let editProduct = async (req, res) => {
    let { id } = req.params
    let { ...obj } = req.body;
    console.log("req.files", req.files)
    // console.log(req.body['multiimage']);

    if (req.files) {
        if (req.files['productImage']) {
            obj['productImage'] = req.files['productImage'][0].filename;  // ← yeh add kar
        }

        if (req.files['productGallery'] && obj['existingImage']) {
            req.files['productGallery'].forEach((user) => {
                obj['existingImage'].push(user.filename)
            })
            obj['productGallery'] = obj['existingImage']
        }
        if (req.files['productGallery'] && !obj['existingImage']) {
            obj['productGallery'] = []
            req.files['productGallery'].forEach((user) => {
                obj['productGallery'].push(user.filename)
            })
        }
    }

    if (!req.files['productGallery'] || req.files['productGallery'].length == 0 && obj['existingImage']) {
        obj['productGallery'] = [];
        obj['existingImage'].forEach((user) => {
            obj['productGallery'].push(user);
        })
    }




    console.log("object is", obj)
    console.log("object galery", obj['productGallery'])

    try {
        let updateProduct = await productModel.updateOne({ _id: id }, {
            $set: obj
        }, { runValidators: true });

        if (updateProduct) {
            res.send({
                _status: true,
                _message: "Product data updated sucessfully",
                updateProduct
            });
        }
    }
    catch (err) {
        res.send({
            _status: false,
            _message: "Product data not updated successfully",
            err: err.message
        })
    }
}

module.exports = { createProductController, parentCategory, subcategoryId, subsubcategoryId, Productmaterial, Productcolor, addProduct, editProduct, getSingleId }