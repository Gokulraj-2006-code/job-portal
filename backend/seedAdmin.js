// Run with: node seedAdmin.js
// Creates a single admin account using ADMIN_EMAIL / ADMIN_PASSWORD from .env,
// or the defaults below. Safe to re-run — skips if the admin already exists.
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");

const run = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL || "admin@jobportal.com";
  const password = process.env.ADMIN_PASSWORD || "Admin@12345";

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Admin already exists: ${email}`);
  } else {
    await User.create({ name: "Platform Admin", email, password, role: "admin" });
    console.log(`Admin created -> email: ${email}  password: ${password}`);
  }

  await mongoose.disconnect();
};

run();
