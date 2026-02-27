const mongoose = require('mongoose');

const SubcategorySchema = new mongoose.Schema({
    subcategoryName: {
        type: String,
        required: [true, "Subcategory name is required"],
        minlength: [3, "Subcategory name must be at least 3 characters long"],
        maxlength: [50, "Subcategory name must be less than 50 characters long"],
    },
    subcategoryImage: {
        type: String,
    },
    parentCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    },
    subcategoryOrder: {
        type: Number,
        required: [true, "Subcategory order is required"],
        min: [1, "Subcategory order must be at least 1"],
    },
    subcategorySlug: {
        type: String,
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    },
    subcategoryStatus: {
        type: Boolean,
        default: true
    }
})

const Subcategory = mongoose.model("subcategory", SubcategorySchema)
module.exports = Subcategory