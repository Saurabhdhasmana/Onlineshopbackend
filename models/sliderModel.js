const mongoose = require('mongoose');

const sliderSchema = new mongoose.Schema({
    sliderTitle: {
        type: String,
        required: [true, 'Title is required'],
        minlength: [3, 'Minimum 3 length is required'],
    },
    sliderImage: {
        type: String,
        required: true
    },
    sliderOrder: {
        type: Number,
        required: [true, 'Order is required'],
        min: [1, "Minimum 1 order is required"]
    },
    sliderSlug: {
        type: String
    },
    changeStatus: {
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

let sliderModel = mongoose.model('slider', sliderSchema);
module.exports = sliderModel;