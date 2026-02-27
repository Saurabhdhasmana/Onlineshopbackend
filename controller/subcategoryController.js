const categoryModel = require('../models/categoryModel');
const subcategoryModel = require('../models/subcategoryModel');


let createSubCategoryController = async (req, res) => {
    let obj = { ...req.body }
    // console.log(req.file);
    if (req.file) {
        if (req.file.filename) {
            obj['subcategoryImage'] = req.file.filename;
        }
    }
    // console.log(obj);
    try {
        let create = subcategoryModel(obj)
        let saved = await create.save();
        res.send({
            _status: true,
            _message: "Subcategory created successfully",
            data: saved
        })
    } catch (err) {
        let data = [];
        let obj = {};
        for (let key in err.errors) {
            obj[key] = err.errors[key].message;
            data.push(obj);
            obj = {};
        }
        res.send({
            _status: false,
            _message: "Subcategory creation failed",
            data
        })
    }
}

let addsubcategoryController = async (req, res) => {

    let filter = {
        isDeleted: false
    }

    let total = await subcategoryModel.find(filter).countDocuments()

    let page = 1;
    let total_records = total;
    let limit = 4;
    let skip = 0;

    if (req.body) {
        if (req.body.page && req.body.page != '') {
            skip = (limit * req.body.page) - limit
        }
    }

    let _paginate = {
        current_page: page,
        total_records,
        totalpage: Math.ceil(total_records / limit),
        limit
    }

    try {
        let subcatData = await subcategoryModel.find(filter).populate('parentCategory', 'categoryName').limit(limit).skip(skip)
        if (subcatData) {
            res.send({
                path: process.env.SUBCATEGORY_UPLOAD_BASE_URL,
                _status: true,
                _paginate,
                _message: "subcategory created successfully",
                subcatData
            })
        }
    }
    catch (err) {
        res.send({
            _status: false,
            _message: "subcategory not found"
        })
    }
}

let parentCategoryController = async (req, res) => {
    try {
        let data = await categoryModel.find().select('categoryName');
        if (data) {
            res.send({
                path: process.env.SUBCaTEGORY_UPLOAD_BASE_URL,
                _status: true,
                data
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "something went wrong",
            err
        })
    }
}

let changeStatus = async (req, res) => {
    let { ids } = req.body;

    try {
        let updatedStatusData = await subcategoryModel.updateMany({ _id: ids }, [{
            $set: {
                subcategoryStatus: {
                    $not: '$subcategoryStatus'
                }
            }
        }], {
            updatePipeline: true,
        })
        if (updatedStatusData) {
            res.send({
                _status: true,
                _message: "Status changed successfully",
                updatedStatusData
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: err.message
        })
    }
}

let editsubCategory = async (req, res) => {

    let { id } = req.params;

    try {
        let data = await subcategoryModel.findOne({ _id: id }).populate('parentCategory', 'categoryName');
        if (data) {
            res.send({
                path: process.env.SUBCATEGORY_UPLOAD_BASE_URL,
                _status: true,
                _message: "Data found",
                data
            })
        }
    }
    catch (err) {
        res.send({
            _status: false,
            _message: err.message,
            err: err.message
        })
    }
}

let updatesubCategory = async (req, res) => {
    let { id } = req.params;
    let data = req.body;

    if (req.file) {
        if (req.file.filename) {
            data['subcategoryImage'] = req.file.filename
        }
    }

    try {
        let updatedData = await subcategoryModel.updateOne({ _id: id }, {
            $set: data
        }, { runValidators: true })

        if (updatedData) {
            res.send({
                _status: true,
                _message: "Data updated successfully",
                updatedData
            })
        }
    }
    catch (err) {
        let obj = {};
        let data = [];
        for (let key in err.errors) {
            obj[key] = err.errors[key].message;
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            message: "Subcategory not updated",
            data
        });
    }
}

let deletesubCategory = async (req, res) => {
    let { ids } = req.body;
    try {
        let deletedData = await subcategoryModel.updateMany({ _id: ids }, {
            $set: {
                isDeleted: true,
                deletedAt: Date.now()
            }
        })
        if (deletedData) {
            res.send({
                _status: true,
                _message: "Data deleted successfully",
                deletedData
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Data deleted successfully",
            err: err.message
        })
    }
}

module.exports = { createSubCategoryController, addsubcategoryController, parentCategoryController, changeStatus, editsubCategory, updatesubCategory, deletesubCategory };