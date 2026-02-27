const mongoose = require('mongoose');

const subsubCategorySchema = new mongoose.Schema({
    subsubCategoryName: {
        type: String,
        required: [true, "subcategory Name is required"],
        minlength: [3, "Minimum 3 Charcters is required"]
    },
    subsubCategoryImage: {
        type: String
    },
    categoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    },
    subCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subcategory"
    },
    subsubCategorySlug: {
        type: String
    },
    subsubCategoryOrder: {
        type: Number,
        min: [1, "Minimum order is 1"],
        required: [true, "subcategory order is required"]
    },
    subsubCategoryStatus: {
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

const subsubCategoryModel = mongoose.model("subsubcategory", subsubCategorySchema);

module.exports = subsubCategoryModel;