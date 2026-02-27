let countryModel = require('../models/countryModel')

let createCountryController = async (req, res) => {
    let { countryName } = req.body;
    let getcountry = await countryModel.findOne({ countryName })
    if (getcountry) {
        res.send({
            _status: false,
            message: "Country name already exists",
            getcountry
        })
        return;
    }
    try {
        let country = countryModel(req.body);
        let countryData = await country.save();

        res.send({
            _status: true,
            _message: "country created",
            countryData
        })
    } catch (err) {
        let data = [];
        let obj = {}
        for (let key in err.errors) {
            obj[key] = err.errors[key].message
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            error: data
        })
    }
}

let viewCountryController = async (req, res) => {
    try {
        let found = await countryModel.find({ isDeleted: false });
        res.send({
            _status: true,
            _message: "country added successfully",
            found
        })
    } catch (err) {
        res.send({
            status: false,
            message: "country not found",
            err
        })
    }
}

let deleteCountryController = async (req, res) => {
    // {soft delete}
    let { id } = req.params;
    try {
        let deletedData = await countryModel.updateOne({ _id: id }, {
            $set: {
                isDeleted: true,
                deletedAt: Date.now()
            }
        });
        res.send({
            _staus: false,
            message: "country deleted successfully",
            deletedData
        })
    } catch (err) {
        res.send({
            status: false,
            message: "Not deleted"
        })
    }
}

let updateCountryController = async (req, res) => {
    let { id } = req.params;
    let data = req.body;
    try {
        let deletedData = await countryModel.updateOne({ _id: id }, {
            $set: data
        }, { runValidators: true })
        res.send({
            _status: true,
            _message: "country updated successfully",
            deletedData
        })
    } catch (err) {
        let obj = {};
        let data = [];
        for (let key in err.errors) {
            obj[key] = err.errors[key].message;
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            data
        });
    }
}

let deleteManyCountryController = async (req, res) => {
    let { ids } = req.body;
    try {
        let updatedData = await countryModel.updateMany({ _id: ids }, {
            $set: {
                isDeleted: true,
                deletedAt: Date.now()
            }
        })
        res.send({
            _status: true,
            message: "Data deleted Successfully",
            updatedData
        })
    } catch (err) {
        res.send({
            _status: false,
            message: "Country not deleted"
        })
    }
}

let statusChanged = async (req, res) => {
    let { ids } = req.body;
    let statusChanged = await countryModel.updateMany({ _id: ids }, [{
        $set: {
            countryStatus: {
                $not: '$countryStatus'
            }
        }
    }], {
        updatePipeline: true
    })
    res.send({
        _status: true,
        message: "Status Changed Sucessfully",
        statusChanged
    })
}

let getSingleData = async (req, res) => {
    let { id } = req.params;
    let data = await countryModel.findOne({ _id: id });
    res.send({
        _status: true,
        message: "Country Found",
        data
    })
    console.log(data)
}


module.exports = { createCountryController, viewCountryController, deleteCountryController, updateCountryController, deleteManyCountryController, statusChanged, getSingleData }