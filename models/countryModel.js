const mongoose = require("mongoose");

const countrySchema = new mongoose.Schema({

    countryName: {
        type: String,
        minlength: [3, "Minimum 3 charcters required in Country Name"],
        maxlength: [20, "Maximum 20 charcters required in Country Name"],
        required: [true, "Country name is required"]
    },

    countryOrder: {
        type: Number,
        min: [1, "Minimum 1 order is required"],
        max: [10, "Maximum 10 order is required"],
        required: [true, 'country order field is required']
    },

    countryStatus: {
        type: Boolean,
        default: true,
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

let countryModel = mongoose.model('country', countrySchema);
module.exports = countryModel;