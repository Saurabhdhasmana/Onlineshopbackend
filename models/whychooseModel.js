const mongoose = require('mongoose');

const whychooseSchema = new mongoose.Schema({
    Title: {
        type: String,
        required: [true, 'Title is required'],
        minlength: [3, 'Minimum 3 length is required'],
    },
    whychooseImage: {
        type: String,
        required: true
    },
    whychooseOrder: {
        type: Number,
        required: [true, 'Order is required'],
        min: [1, "Minimum 1 order is required"]
    },
    whychooseDescription: {
        type: String,
        required: [true, 'description is required'],
        min: [1, "Minimum 1 order is required"]
    },
    whychooseSlug: {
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

let whychooseModel = mongoose.model('whychoose', whychooseSchema);
module.exports = whychooseModel;