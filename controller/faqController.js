let faqModel = require('../models/faqModel');

let createFaqController = async (req, res) => {
    let { ...obj } = req.body;


    // obj['sliderImage'] = 
    try {
        let faq = faqModel(obj);
        let faqData = await faq.save();

        res.send({
            _status: true,
            message: "Faq created Successfully",
            faqData
        })
    }
    catch (err) {
        let data = [];
        let obj = {}
        for (let key in err.errors) {
            obj[key] = err.errors[key].message;
            data.push(obj);
            obj = {}
        }
        res.send({
            _status: false,
            message: "Faq is not created",
            data
        });
    }
};

let viewFaqController = async (req, res) => {
    try {
        let faqData = await faqModel.find({ isDeleted: false });
        res.send({
            _status: true,
            message: "faq fetched succefully",
            faqData
        })
    }
    catch (err) {
        res.send({
            _status: false,
            message: "faq is created successfully",
            err
        })
    }
};

let deleteFaqController = async (req, res) => {
    // {soft delete}
    let { id } = req.params;
    try {
        let deletedData = await faqModel.updateOne({ _id: id }, {
            $set: {
                isDeleted: true,
                deletedAt: Date.now()
            }
        })
        res.send({
            _status: true,
            message: 'faq deleted successfully',
            deletedData
        });
    } catch (err) {
        res.send({
            _status: true,
            message: 'faq not deleted',
            err
        })
    }
};

let updateFaqController = async (req, res) => {
    let { id } = req.params;
    let data = req.body;
    try {
        let updatedData = await faqModel.updateOne({ _id: id }, {
            $set: req.body
        }, { runValidators: true })
        res.send({
            _status: true,
            message: "faq updated successfully",
            updatedData
        })
    } catch (err) {
        let obj = {};
        let data = []
        for (let key in err.errors) {
            obj[key] = err.errors[key].message;
            data.push(obj);
            obj = {};
        }
        res.send({
            _status: false,
            message: "not updated successfully",
            data
        })
    }
};

let multiDeleteController = async (req, res) => {
    let { ids } = req.body;

    try {
        let updatedData = await faqModel.updateMany({ _id: ids }, {
            isDeleted: true,
            deletedAt: Date.now()
        })
        res.send({
            _status: true,
            message: "faq's deleted successfully",
            updatedData
        })
    } catch (err) {
        res.send({
            _status: true,
            message: "data is not deleted successfully",
            err
        })
    }
};


let singleFaqController = async (req, res) => {
    console.log(req.params)
    let { id } = req.params;
    let singleData = await faqModel.findOne({ _id: id });
    res.send({
        _status: true,

        singleData
    })
}

let changeStatus = async (req, res) => {
    let { ids } = req.body;

    let updatedStatus = await faqModel.updateMany({ _id: ids }, [{
        $set: {
            faqStatus: {
                $not: '$faqStatus'
            }
        }
    }], {
        updatePipeline: true,
    })

    res.send({
        _status: true,
        message: "Status chnaged Sucessfully",
        updatedStatus
    })
}

module.exports = { createFaqController, viewFaqController, deleteFaqController, updateFaqController, multiDeleteController, singleFaqController, changeStatus }