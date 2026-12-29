const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
    course: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Course',
        required: true
    },

    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3
    },

    content: {
        type: String,
        required: true,
        trim: true,
        minlength: 10
    },

    videoUrl: {
        type: String,
        trim: true,
        default: ''
    },

    order: {
        type: Number,
        required: true,
        min: 1
    }
}, {
    timestamps: true
});

lessonSchema.index(
    { course: 1, order: 1 },
    { unique: true }
);

const Lesson = mongoose.model('Lesson', lessonSchema);

module.exports = Lesson;