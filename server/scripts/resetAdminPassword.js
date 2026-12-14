
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");

async function resetAdminPassword() {
  try {
    const username = process.env.ADMIN_USERNAME?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!username || !password || password.length < 12) {
      throw new Error("Valid admin credentials are required. Password must be at least 12 characters.");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    const admin = await Admin.findOne({ username });

    if (!admin) {
      throw new Error("Admin account not found.");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await Admin.updateOne(
      { _id: admin._id },
      { $set: { password: hashedPassword } }
    );

    console.log("Admin password updated successfully.");
    console.log("Password has been securely hashed.");
  } catch (error) {
    console.error("Password reset failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

resetAdminPassword();
