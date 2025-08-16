import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  name: String,
  email: String,
  skills: [String],
  github: String,
  projects: [
    {
      title: String,
      description: String,
      link: String,
    },
  ],
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

export default mongoose.model("UserProfile", profileSchema);
