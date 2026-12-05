import mongoose from "mongoose";

const checkResultSchema = new mongoose.Schema({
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
  status: {
    type: String,
    enum: ["UP", "DOWN"],
    required: true,
  },
  statusCode: {
    type: Number,
    default: null,
  },
  responseTimeMs: {
    type: Number,
    min: 0,
    default: null,
  },
  errorType: {
    type: String,
    default: null,
  },
  errorMessage: {
    type: String,
    default: null,
  },
  checkedAt: {
    type: Date,
    default: Date.now,
    required: true,
  },
  expireAt: {
    type: Date,
    default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
  },
});
checkResultSchema.index({ expireAt: 1 }, { expireAfterSeconds: 0 });

const CheckResult = mongoose.model("CheckResult", checkResultSchema);

export default CheckResult;
