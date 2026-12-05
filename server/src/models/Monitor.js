import mongoose from "mongoose";

const monitorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },

    url: {
      type: String,
      required: true,
      trim: true,
    },
    method: {
      type: String,
      enum: ["GET"],
      default: "GET",
      required: true,
    },

    intervalMinutes: {
      type: Number,
      enum: [5, 10, 15],
      default: 5,
      required: true,
    },

    timeoutMs: {
      type: Number,
      min: 1000,
      max: 30000,
      default: 10000,
      required: true,
    },

    expectedStatusCodes: {
      type: [Number],
      default: [200],
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    currentStatus: {
      type: String,
      enum: ["UP", "DOWN", "DEGRADED", "PAUSED"],
      default: "PAUSED",
    },
  },
  {
    timestamps: true,
  }
);

const Monitor = mongoose.model("Monitor", monitorSchema);

export default Monitor;
