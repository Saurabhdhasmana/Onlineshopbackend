const materialModel = require("../models/materialModel.js");

let creatematerialController = async (req, res) => {

    let { materialName } = req.body;
    let getMaterial = await materialModel.findOne({ materialName })
    if (getMaterial) {
        res.send({
            _status: false,
            data: [{ key: "Material name already exists" }],
            getMaterial
        })
        return;
    }
    try {
        let material = materialModel(req.body);
        let materialData = await material.save();

        res.send({
            _status: true,
            _message: "material created successfully",
            materialData
        })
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

let addmaterialController = async (req, res) => {
    console.log(req.body)
    let filter = {
        isDeleted: false
    }
    let total_records = await materialModel.find(filter).countDocuments();

    let limit = 4;
    let current_page = 1;
    let total_pages = Math.ceil(total_records / limit);
    let skip = 0;

    let _paginate = {
        limit,
        current_page,
        total_pages,
        total_records
    }

    if (req.body) {
        if (req.body.page && req.body.page != '') {
            skip = (limit * req.body.page) - limit
        }
    }




    try {
        let found = await materialModel.find(filter).limit(limit).skip(skip);
        if (found) {
            res.send({
                _staus: true,
                _paginate,
                _message: "material added successfully",
                found
            })
        }
    } catch (err) {
        res.send({
            status: false,
            message: "material not found",
            err
        })
    }
}

let deleteMaterialController = async (req, res) => {
    // {soft delete}
    let { id } = req.params;
    try {
        let deletedData = await materialModel.updateOne({ _id: id }, {
            $set: {
                isDeleted: true,
                deletedAt: Date.now()
            }
        });
        res.send({
            _staus: false,
            message: "material deleted successfully",
            deletedData
        })
    } catch (err) {
        res.send({
            status: false,
            message: "Not deleted"
        })
    }
}

let multiDeleteMaterialController = async (req, res) => {
    let { ids } = req.body;
    try {
        let updatedData = await materialModel.updateMany({ _id: ids }, {
            $set: {
                isDeleted: true,
                deletedAt: Date.now()
            }
        })
        res.send({
            _status: true,
            message: "materials deleted Successfully",
            updatedData
        })
    } catch (err) {
        res.send({
            _status: false,
            message: "Material not deleted"
        })
    }
}

let updateMaterialController = async (req, res) => {
    let { id } = req.params;
    let data = req.body;
    try {
        let deletedData = await materialModel.updateOne({ _id: id }, {
            $set: data
        }, { runValidators: true }) // validation ispe bhi check hogi
        res.send({
            _status: true,
            _message: "material updated successfully",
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
            message: "material not added",
            data
        });
    }
}

let getSingleMaterialData = async (req, res) => {
    let { id } = req.params;
    let getSingleData = await materialModel.findOne({ _id: id });
    res.send({
        _status: true,
        message: "Single material found",
        getSingleData
    })
}


let changeStatus = async (req, res) => {
    let { ids } = req.body;
    console.log("ids is", ids)
    let updatedStatus = await materialModel.updateMany({ _id: ids }, [{
        $set: {
            materialStatus: {
                $not: '$materialStatus'
            }
        }
    }],
        {
            updatePipeline: true
        })

    res.send({
        _status: true,
        message: "Status changed successfully",
        updatedStatus
    })
}

module.exports = { creatematerialController, addmaterialController, deleteMaterialController, multiDeleteMaterialController, updateMaterialController, getSingleMaterialData, changeStatus }