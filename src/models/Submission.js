
import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    assignmentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Assignment",
      required: true
    },

    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    content: {
      type: String,
      required: true
    },

    marks: {
      type: Number,
      default: null
    },

    feedback: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;
