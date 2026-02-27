const mySlug = require("../config/helper");

const categoryModel = require('../models/categoryModel');
const Subcategory = require("../models/subcategoryModel");
const subsubCategoryModel = require('../models/subsubcategoryModel');
const { path } = require("../routes/admin/SubSubcategoryRoute");


let createsubsubCategoryController = async (req, res) => {
    let { ...obj } = req.body;

    let slug = mySlug(obj.subsubCategoryName);

    if (slug) {
        obj['subsubCategorySlug'] = slug
    }

    if (req.file) {
        if (req.file.filename) {
            obj['subsubCategoryImage'] = req.file.filename;
        }
    }

    try {
        let data = subsubCategoryModel(obj);
        let createData = await data.save();
        if (createData) {
            res.send({
                _status: true,
                _message: "Subsubcategory created successfully",
                data: createData
            })
        }
    } catch (err) {
        let obj = {};
        let data = [];
        for (let key in err.errors) {
            obj[key] = err.errors[key].message;
            data.push(obj);
            obj = {};
        }
        res.send({
            _status: false,
            _message: "Subsubcategory creation failed",
            data
        })
    }
}

let categoryController = async (req, res) => {
    try {
        let data = await categoryModel.find().select('categoryName');
        if (data) {
            res.send({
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

let subcategoryController = async (req, res) => {

    let { id } = req.params;
    console.log("id", id)
    let filter = {
        isDeleted: false,
        parentCategory: id
    }
    console.log("filter", filter)
    try {
        let subcatData = await Subcategory.find(filter).select('subcategoryName');
        if (subcatData) {
            res.send({
                _status: true,
                data: subcatData
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            err: err.message
        })
    }
}

let addsubsubcategoryController = async (req, res) => {
    let filter = {
        isDeleted: false,
    }
    let total_records = await subsubCategoryModel.find(filter).countDocuments();

    let current_page = 1;
    let skip = 0;
    let limit = 5;
    let total_pages = Math.ceil(total_records / limit);
    total_records

    if (req.body) {
        if (req.body.page && req.body.page != '') {
            skip = (limit * req.body.page) - limit;
        }
    }

    let _paginate = {
        total_records,
        current_page,
        total_pages,
        skip
    }

    try {
        let findData = await subsubCategoryModel.find(filter).limit(limit).skip(skip)
            .populate('categoryId', 'categoryName').populate('subCategoryId', 'subcategoryName');
        if (findData) {
            res.send({
                _status: true,
                _message: "subsubCategory created successfully",
                findData,
                path: process.env.SUBSUBCATEGORY_UPLOAD_BASE_URL,
                _paginate
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "subsubcategory not created successfully",
            err: err.message
        })
    }
}

let getsingleDataController = async (req, res) => {
    let { id } = req.params

    try {
        let subcatData = await subsubCategoryModel.findOne({ _id: id }).populate('subCategoryId', 'subcategoryName');
        if (subcatData) {
            res.send({
                _status: true,
                _message: "Subcategory found",
                subcatData,
                path: process.env.SUBSUBCATEGORY_UPLOAD_BASE_URL
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "error occured",
            err: err.message
        })
    }
}

let getSubcategoryId = async (req, res) => {
    let { id } = req.params;
    try {
        let data = await Subcategory.find({ parentCategory: id }).select('subcategoryName');
        res.send({
            _status: true,
            data
        });
    } catch (err) {
        res.send(
            {
                _status: false,
                _message: "Not found",
                err: err.message
            }
        )

    }


}

let updatesubsubCategory = async (req, res) => {
    let { id } = req.params;
    let obj = { ...req.body };

    if (req.file) {
        if (req.file.filename) {
            obj['subsubCategoryImage'] = req.file.filename;
        }
    }


    try {
        let updateData = await subsubCategoryModel.updateOne({ _id: id }, {
            $set: obj,
        }, { runValidators: true });
        if (updateData) {
            res.send({
                _status: true,
                _message: "Data updated successfully",
                updateData
            })
        }
    }
    catch (err) {
        let obj = {};
        let data = [];
        for (let key in err.errors) {
            obj[key] = err.errors[key].message;
            data.push(obj);
            obj = {};
        }
        res.send({
            _status: false,
            _message: "Data Updattion is failed",
            data
        })
    }
}

let changeStatus = async (req, res) => {

    let { ids } = req.body;
    try {
        let updateStatus = await subsubCategoryModel.updateMany({ _id: ids }, [{
            $set: {
                subsubCategoryStatus: {
                    $not: '$subsubCategoryStatus'
                }
            }
        }], { updatePipeline: true });
        if (updateStatus.modifiedCount >= 1) {
            res.send({
                _status: true,
                _message: "Status updated successfully",
                updateStatus
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Status not updated successfully",
            err: err.message
        })
    }

}

let multiDelete = async (req, res) => {
    let { ids } = req.body;
    try {
        let multidelete = await subsubCategoryModel.updateMany({ _id: ids }, {
            $set: {
                isDeleted: true,
                deletedAt: Date.now()
            }
        });
        console.log(multidelete)
        if (multidelete.modifiedCount >= 1) {
            res.send({
                _status: true,
                _message: "multiple subsubcat deleted",
                multiDelete
            })
        }
    }
    catch (err) {
        res.send({
            _status: false,
            _message: "subsubCategory not deleted sucessfully",
            err: err.message
        })
    }
}

module.exports = { createsubsubCategoryController, categoryController, subcategoryController, addsubsubcategoryController, getsingleDataController, getSubcategoryId, updatesubsubCategory, changeStatus, multiDelete };