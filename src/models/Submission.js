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

    status: {
      type: String,
      enum: ["submitted", "reviewed"],
      default: "submitted"
    },

    marks: {
      type: Number,
      default: null
    },

    feedback: {
      type: String,
      default: null
    },

    submittedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

// One submission per student per assignment
submissionSchema.index(
  { assignmentId: 1, studentId: 1 },
  { unique: true }
);

const Submission = mongoose.model("Submission", submissionSchema);

export default Submission;