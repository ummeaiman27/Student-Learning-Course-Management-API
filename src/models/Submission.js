const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
    assignment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Assignment',
        required: true
    },

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    content: {
        type: String,
        required: true,
        trim: true,
        minlength: 10
    },

    status: {
        type: String,
        enum: ['submitted', 'graded'],
        default: 'submitted'
    },

    marks: {
        type: Number,
        default: null,
        min: 0
    },

    feedback: {
        type: String,
        trim: true,
        default: null
    },

    submittedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});


submissionSchema.index(
    { assignment: 1, student: 1 },
    { unique: true }
);

const Submission = mongoose.model('Submission', submissionSchema);

module.exports = Submission;