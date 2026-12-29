const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },

    lesson: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Lesson',
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3
    },

    description: {
        type: String,
        required: true,
        trim: true,
        minlength: 10
    },

    dueDate: {
        type: Date,
        required: true
    },

    totalMarks: {
        type: Number,
        required: true,
        min: 1
    }
}, {
    timestamps: true
});

const Assignment = mongoose.model('Assignment', assignmentSchema);

module.exports = Assignment;