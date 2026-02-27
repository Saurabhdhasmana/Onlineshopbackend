const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    categoryName: {
        type: String,
        required: [true, "category name is required"],
        minlength: [3, "Minimum 3 character is required"],
        maxlength: [20, "Max 20 character is required"]
    },
    categoryOrder: {
        type: Number,
        required: [true, "category order is required "],
        min: [1, "Minimum 1 order is required"],
        max: [10, "Maximum 10 order is required"]
    },
    categoryImage: {
        type: String,
        required: true
    },
    categorySlug: {
        type: String
    },

    categoryStatus: {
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

const categoryModel = mongoose.model('category', categorySchema)

module.exports = categoryModel;