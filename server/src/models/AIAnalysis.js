import mongoose from "mongoose";

const aiAnalysisSchema = new mongoose.Schema(
  {
    incidentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Incident",
      required: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    provider: {
      type: String,
      enum: ["GEMINI"],
      default: "GEMINI",
      required: true,
    },

    model: {
      type: String,
      required: true,
    },

    inputHash: {
      type: String,
      required: true,
    },

    summary: {
      type: String,
      required: true,
    },

    severity: {
      type: String,
      enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
      required: true,
    },

    possibleCauses: {
      type: [String],
      required: true,
    },

    recommendedActions: {
      type: [String],
      required: true,
    },

    confidence: {
      type: Number,
      min: 0,
      max: 1,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const AIAnalysis = mongoose.model("AIAnalysis", aiAnalysisSchema);

export default AIAnalysis;