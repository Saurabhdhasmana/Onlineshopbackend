const mongoose = require("mongoose");

const materialSchema = new mongoose.Schema({

    materialName: {
        type: String,
        minlength: [3, "Minimum 3 charcters required in Material Name"],
        maxlength: [20, "Maximum 20 charcters required in Material Name"],
        required: [true, 'Material name is required']
    },

    materialOrder: {
        type: Number,
        min: [1, "Minimum 1 order is required"],
        max: [10, "Maximum 10 order is required"],
        required: [true, 'Material order is required']
    },

    materialStatus: {
        type: Boolean,
        default: true,
    },

    materialStatus: {
        type: Boolean,
        default: true
    },

    isDeleted: {
        type: Boolean,
        default: false
    },

    deletedAt: {
        type: Date,
        default: null
    }

})

let materialModel = mongoose.model('material', materialSchema);
module.exports = materialModel;