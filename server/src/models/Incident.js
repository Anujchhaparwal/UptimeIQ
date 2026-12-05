import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    monitorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Monitor",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["AVAILABILITY", "PERFORMANCE"],
      required: true,
    },
    status: {
      type: String,
      enum: ["OPEN", "RESOLVED"],
      default: "OPEN",
      required: true,
    },
    startedAt: {
      type: Date,
      default: Date.now,
      required: true,
    },
    resolvedAt: {
      type: Date,
      default: null,
    },
    failureCount: {
      type: Number,
      default: 1,
      min: 1,
    },
    latestError: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);
const Incident = mongoose.model("Incident", incidentSchema);

export default Incident;
