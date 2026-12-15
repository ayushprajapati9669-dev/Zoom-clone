import mongoose from "mongoose";
const meetingSchema = new mongoose.Schema({
      userId: {
            type: String,
            required: true
      },
      meetingCode: {
            type: String,
            required: true,
            unique: true
      },
      date: {
            type: Date,
            default: Date.now
      }
});
export const Meeting = mongoose.model("Meeting", meetingSchema);