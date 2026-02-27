const mySlug = require("../config/helper");
const sliderModel = require("../models/sliderModel");

let createSliderController = async (req, res) => {


    let obj = { ...req.body };

    let myslug = mySlug(obj.sliderTitle);

    if (myslug) {
        obj['sliderSlug'] = myslug
    }

    if (req.file) {
        if (req.file.filename) {
            obj['sliderImage'] = req.file.filename
        }
    }

    try {
        let slider = sliderModel(obj);
        let data = await slider.save();
        if (data) {
            res.send({
                _status: true,
                _message: "Slider created successfully",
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
            _message: "Slider not created successfully",
            data
        })
    }
}

let addsliderController = async (req, res) => {
    let filter = {
        isDeleted: false
    }
    try {
        let findData = await sliderModel.find(filter);
        if (findData) {
            res.send({
                _status: true,
                _message: "Slider added successfully",
                findData,
                path: process.env.SLIDER_UPLOAD_BASE_URL
            })
        }
    }
    catch (err) {
        res.send({
            _status: false,
            _message: "Slider not added",
            err: err.message
        })
    }
}

let editController = async (req, res) => {
    let { id } = req.params;
    try {
        let find = await sliderModel.findOne({ _id: id });
        if (find) {
            res.send({
                _status: true,
                _message: "Slider found sucessfully",
                find,
                path: process.env.SLIDER_UPLOAD_BASE_URL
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

let updateController = async (req, res) => {
    let obj = { ...req.body };

    if (req.file) {
        if (req.file.filename) {
            obj['sliderImage'] = req.file.filename
        }
    }

    let { id } = req.params;

    try {
        let updateSlider = await sliderModel.updateOne({ _id: id }, {
            $set: obj
        },
            { updatePipeline: true }
        );
        console.log("updated slider", updateSlider)
        if (updateSlider.modifiedCount >= 1) {
            res.send({
                _status: true,
                _message: "Status updated sucessfully",
                updateSlider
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
            _message: "Slider not created successfully",
            data
        })
    }

}

let slidermultiDelete = async (req, res) => {
    let { ids } = req.body
    try {
        let deletedData = await sliderModel.updateMany({ _id: ids }, {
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
        let sliderData = await sliderModel.updateMany({ _id: ids }, [{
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

module.exports = { createSliderController, addsliderController, slidermultiDelete, editController, changeStatus, updateController }