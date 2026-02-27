let colorModel = require('../models/colorModel')
let createColorController = async (req, res) => {

    let { colorName } = req.body;
    let found = await colorModel.findOne({ colorName });
    if (found) {
        res.send({
            _status: false,
            data: [{ key: "color already exists" }],
        })
        return;
    }
    try {
        let color = colorModel(req.body);
        let savedColor = await color.save();

        res.send({
            _status: true,
            _message: "color created successfully",
            savedColor
        });

    } catch (err) {
        let data = [];
        let obj = {};
        console.log(err.errors);
        for (let key in err.errors) {
            obj[key] = err.errors[key].message;
            data.push(obj);
            obj = {};
        }
        res.send({
            _status: false,
            _message: "color creation failed",
            data
        })
    }
};

let addColorController = async (req, res) => {

    let filterData = {
        isDeleted: false
    }

    console.log("req.body", req.body);

    if (req.body) {
        if (req.body.name && req.body.name != '') {
            filterData['colorName'] = req.body.name
        }
        if (req.body.code && req.body.code != '') {
            filterData['colorCode'] = req.body.code
        }
    }

    let total_records = await colorModel.find(filterData).countDocuments();


    let page = 1;
    let limit = 3;
    let skip = 0;

    if (req.body) {
        if (req.body.currentPage && req.body.currentPage != '') {
            page = req.body.currentPage;
            skip = (limit * page) - limit
        }
    }
    console.log("current page", req.body.currentPage);

    let _paginate = {
        total_records,
        limit,
        currentPage: page,
        total_pages: Math.ceil(total_records / limit)
    }
    console.log(total_records);

    try {
        let colorsData = await colorModel.find(filterData).sort({
            _id: "desc"
        }).limit(limit).skip(skip);
        res.send({
            _status: true,
            _message: "colors fetched successfully",
            colorsData,
            _paginate
        })
    } catch (err) {
        res.send({
            _status: false,
            message: err.message
        })
    }
}

let deleteColorController = async (req, res) => {
    let { id } = req.params;

    // {soft delete}

    let deletedData = await colorModel.updateOne({ _id: id }, {
        $set: {
            isDeleted: true,
            deletedAt: Date.now()
        }
    });

    res.send({
        _status: "color deleted successfully",
        _message: "color deleted",
        deletedData
    })
};

let updateColorControlller = async (req, res) => {

    let { id } = req.params
    let data = req.body;
    try {
        let updatedData = await colorModel.updateOne({ _id: id }, {
            $set: data
        },
            { runValidators: true }

        )
        res.send({
            _status: true,
            _message: "color updated successfully",
            updatedData
        })
    }
    catch (err) {
        let data = []
        let obj = {}
        for (let key in err.errors) {
            obj[key] = err.errors[key].message;
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            message: data
        });
    }
};

let deleteMultiColorController = async (req, res) => {
    let { ids } = req.body;

    let deleteMany = await colorModel.updateMany({ _id: ids }, {
        $set: {
            isDeleted: true,
            deletedAt: Date.now()
        }
    })

    if (deleteMany) {
        res.send({
            _status: true,
            _message: "colors deleted successfully",
            deleteMany
        })
    }
}


let getSingleColor = async (req, res) => {
    let { id } = req.params;
    let singleData = await colorModel.findOne({ _id: id });
    res.send({
        _status: true,
        message: "Color found successfully",
        singleData
    })
}

let statusChangeController = async (req, res) => {
    let { ids } = req.body;
    try {
        let statusUpdate = await colorModel.updateMany({ _id: ids }, [{
            $set: {
                colorStatus: {
                    $not: '$colorStatus'
                }
            }
        }], { updatePipeline: true }
        )
        res.send({
            _status: true,
            message: "Status changed successfully",
            statusUpdate
        })
    } catch (err) {
        res.send({
            _status: true,
            message: "Status changed successfully",
            err
        })
    }
}

module.exports = { createColorController, addColorController, deleteColorController, updateColorControlller, deleteMultiColorController, getSingleColor, statusChangeController }