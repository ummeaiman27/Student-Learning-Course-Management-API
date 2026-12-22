import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    instructorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft"
    }
  },
  { timestamps: true }
);

// Indexes for faster course queries
courseSchema.index({ status: 1, createdAt: -1 });
courseSchema.index({ title: 1 });

const Course = mongoose.model("Course", courseSchema);

export default Course;