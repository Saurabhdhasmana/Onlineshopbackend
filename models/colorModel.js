const mongoose = require('mongoose');

const schema = new mongoose.Schema({

    colorName: {
        type: String,
        required: [true, "color name is required"],
        minlength: [3, "color name must be at least 3 characters long"],
        maxlength: [20, "color name must be at most 20 characters long"]
    },

    colorCode: {
        type: String,
        required: [true, "color code is required"]
    },

    colorOrder: {
        type: Number,
        min: [1, "minmimum 1 order is required"],
        max: [5, "maximum 5 order can be placed"],
        required: [true, 'color order is rquired']
    },

    colorStatus: {
        type: Boolean,
        default: true,
    },

    isDeleted: {
        type: Boolean,
        default: false,
    },

    deletedAt: {
        type: Date,
        default: null,
    }
});

const colorModel = mongoose.model('color', schema);

module.exports = colorModel;
