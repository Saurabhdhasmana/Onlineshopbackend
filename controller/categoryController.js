let categoryModel = require('../models/categoryModel');
let mySlug = require('../config/helper')

let createCategoryController = async (req, res) => {
    let obj = { ...req.body };
    console.log("process", process.env.UPLOAD_BASE_URL)
    console.log("NAME", process.env.NAME)
    let slug = mySlug(obj.categoryName);
    obj["categorySlug"] = slug

    if (req.file) {
        if (req.file.filename) {
            obj['categoryImage'] = req.file.filename;
        }
    }

    let found = await categoryModel.findOne({ categoryName: obj.categoryName });

    if (found) {
        res.send({
            _status: false,
            data: [{
                "message": "category name is already included"
            }]
        })
        return;
    }

    try {
        let category = categoryModel(obj);
        let categorySaved = await category.save();
        res.send({
            _status: true,
            _message: "category created successfully",
            categorySaved
        })
        console.log(categorySaved);
    } catch (err) {
        let data = []
        let obj = {}
        for (let key in err.errors) {
            obj[key] = err.errors[key].message
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            _message: "category creation is failed",
            data
        })
    }
}

let addCategoryController = async (req, res) => {

    console.log(req.body)
    let filter = {
        isDeleted: false
    }

    let total = await categoryModel.find(filter).countDocuments();

    let page = 1;
    let total_records = total;
    let limit = 5;
    let skip = 0;

    if (req.body) {
        if (req.body.page && req.body.page != '') {
            skip = (limit * req.body.page) - limit
        }
    }

    let _paginate = {
        current_page: page,
        total_records,
        total_pages: Math.ceil(total_records / limit)
    }

    try {
        let addCategory = await categoryModel.find(filter).limit(limit).skip(skip);
        res.send({
            _paginate,
            _status: true,
            message: "color added successfully",
            path: process.env.UPLOAD_BASE_URL,
            addCategory
        })
    }

    catch (err) {
        res.send({
            _status: false,
            err: err.message
        })
    }
}

let singleCategory = async (req, res) => {
    let { id } = req.params;
    try {
        let data = await categoryModel.findOne({ _id: id });
        if (data) {
            res.send({
                _status: true,
                message: "Category Found",
                path: process.env.UPLOAD_BASE_URL,
                data
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            err
        })
    }
}

let updateCategory = async (req, res) => {
    let { id } = req.params;
    let editeddata = req.body;
    console.log("file name", req.file?.filename);

    if (req.file) {
        if (req.file.filename) {
            editeddata['categoryImage'] = req.file.filename;
        }
    }

    try {
        let data = await categoryModel.updateOne({ _id: id }, { $set: editeddata });
        res.send({
            _status: true,
            _message: "Category updated successfully",
            data
        })
    } catch (err) {
        let data = []
        let obj = {}
        for (let key in err.errors) {
            obj[key] = err.errors[key].message
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            _message: "category update is failed",
            err: err.message,
            data
        })
    }
}


let multideleteController = async (req, res) => {
    let { ids } = req.body;
    console.log("id is", ids);
    try {
        let updateMany = await categoryModel.updateMany({ _id: ids }, {
            $set: {
                isDeleted: true,
                deletedAt: Date.now()
            }
        })
        console.log("delete", updateMany);
        if (updateMany.modifiedCount >= 1) {
            res.send({
                _status: true,
                _message: "Categories deleted Successfully",
                updateMany
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Data deleted sucessfully",
            err: err.message
        })
    }
}

let changeStatus = async (req, res) => {
    let { ids } = req.body;
    try {
        let data = await categoryModel.updateMany({ _id: ids }, [{
            $set: {
                categoryStatus: {
                    $not: '$categoryStatus'
                }
            }
        }], { updatePipeline: true });
        console.log(data);

        if (data.modifiedCount >= 1) {
            res.send({
                _status: true,
                _message: "Status Changed Successfully",
                data
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Status not changed",
            err: err.message
        })
    }
}

module.exports = { createCategoryController, addCategoryController, singleCategory, updateCategory, multideleteController, changeStatus };