import UserProfile from "../models/UserProfile.js";

// Create or update profile
export const upsertProfile = async (req, res) => {
  try {
    const { name, email, skills, github, projects } = req.body;
    const existing = await UserProfile.findOne({ userId: req.user.id });

    if (existing) {
      existing.name = name;
      existing.email = email;
      existing.skills = skills;
      existing.github = github;
      existing.projects = projects;
      await existing.save();
      return res.json(existing);
    }

    const newProfile = new UserProfile({
      name, email, skills, github, projects, userId: req.user.id,
    });
    await newProfile.save();
    res.status(201).json(newProfile);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get own profile
export const getProfile = async (req, res) => {
  try {
    const profile = await UserProfile.findOne({ userId: req.user.id });
    if (!profile) return res.status(404).json({ message: "Profile not found" });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
