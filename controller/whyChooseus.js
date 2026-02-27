const mySlug = require("../config/helper");
let whychooseModel = require('../models/whychooseModel')

let createController = async (req, res) => {

    let obj = { ...req.body };

    let myslug = mySlug(obj.Title);

    if (myslug) {
        obj['whychooseSlug'] = myslug
    }

    if (req.file) {
        if (req.file.filename) {
            obj['whychooseImage'] = req.file.filename
        }
    }

    try {
        let whychoose = whychooseModel(obj);
        let data = await whychoose.save();
        if (data) {
            res.send({
                _status: true,
                _message: "Created successfully",
                data
            })
        }
    }
    catch (err) {
        let obj = {};
        let data = []
        for (element in err.errors) {
            obj[element] = err.errors[element].message;
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            _message: "Not created successfully",
            data
        })
    }
}

let addwhychooseController = async (req, res) => {
    let filter = {
        isDeleted: false
    }
    try {
        let findData = await whychooseModel.find(filter);
        if (findData) {
            res.send({
                _status: true,
                _message: "added successfully",
                findData,
                path: process.env.WHYCHOOSE_UPLOAD_BASE_URL
            })
        }
    }
    catch (err) {
        res.send({
            _status: false,
            _message: "not added",
            err: err.message
        })
    }
}

let singlewhychooseeditController = async (req, res) => {
    let { id } = req.params;
    try {
        let find = await whychooseModel.findOne({ _id: id });
        if (find) {
            res.send({
                _status: true,
                _message: "found sucessfully",
                find,
                path: process.env.WHYCHOOSE_UPLOAD_BASE_URL
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Not found",
            err: err.message
        })
    }
}

let whychooseupdateController = async (req, res) => {
    let obj = { ...req.body };

    if (req.file) {
        if (req.file.filename) {
            obj['whychooseImage'] = req.file.filename
        }
    }

    let { id } = req.params;

    try {
        let whychoose = await whychooseModel.updateOne({ _id: id }, {
            $set: obj
        },
            { updatePipeline: true }
        );
        console.log("updated whychoose", whychoose)
        if (whychoose.modifiedCount >= 1) {
            res.send({
                _status: true,
                _message: "Status updated sucessfully",
                whychoose
            })
        }
    }
    catch (err) {
        let obj = {};
        let data = []
        for (element in err.errors) {
            obj[element] = err.errors[element].message;
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            _message: "Not created successfully",
            data
        })
    }
}

let whychoosemultiDelete = async (req, res) => {
    let { ids } = req.body
    try {
        let deletedData = await whychooseModel.updateMany({ _id: ids }, {
            $set: {
                isDeleted: true,
                deletedAt: Date.now()
            }
        })
        if (deletedData) {
            res.send({
                _status: true,
                _message: "Multiple data deleted successfully",
                deletedData
            })
        }
    }
    catch (err) {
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
        let sliderData = await whychooseModel.updateMany({ _id: ids }, [{
            $set: {
                changeStatus: {
                    $not: '$changeStatus'
                }
            }
        }], { updatePipeline: true })
        if (sliderData) {
            res.send({
                _status: true,
                _message: "Status changed successfully",
                sliderData
            })
        }
    } catch (err) {
        res.send({
            _status: false,
            _message: "Status changed suceessfully",
            err: err.message
        })
    }
}

module.exports = { createController, addwhychooseController, whychoosemultiDelete, singlewhychooseeditController, changeStatus, whychooseupdateController }