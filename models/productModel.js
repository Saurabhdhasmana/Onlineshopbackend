const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: [true, "Product name is required"],
        minlength: [3, "Minimum 3 character is required"]
    },
    parentCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "category"
    },
    subCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subcategory"
    },
    subsubCategoryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "subsubcategory"
    },
    productImage: {
        type: String
    },
    productGallery: {
        type: Array
    },
    material: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "material"
    }],
    color: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "color"
    }],
    isBestselling: {
        type: Number,
        default: 0
    },
    isToprated: {
        type: Number,
        default: 0
    },
    isUpselling: {
        type: Number,
        default: 0
    },
    price: {
        type: Number,
    },
    actualPrice: {
        type: Number
    },
    totalStocks: {
        type: Number
    },
    order: {
        type: Number
    },
    description: {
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
    changeStatus: {
        type: Boolean,
        default: true
    }
})

const productModel = mongoose.model('product', productSchema);

module.exports = productModel;