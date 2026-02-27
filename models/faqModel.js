const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({

    faqQuestion: {
        type: String,
        required: [true, 'Question is required']
    },
    faqAnswer: {
        type: String,
        required: [true, 'Answer is required']
    },
    faqOrder: {
        type: Number,
        min: [1, "Minimum 1 order is required"],
        max: [10, "Maximum 10 order is required"],
        required: [true, 'faqOrder is required']
    },
    faqStatus: {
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

const faqModel = mongoose.model('faq', faqSchema);
module.exports = faqModel;