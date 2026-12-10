const dotenv = require("dotenv");
dotenv.config();
const bcryptjs = require("bcryptjs");
const mongoose = require("mongoose");
const User = require("../models/user.model.js");
const connectDB = require("./db");

const seedSuperUser = async () => {
  try {
    const requiredConfig = [
      "SUPER_USERNAME",
      "SUPER_EMAIL",
      "SUPER_PASSWORD",
      "MONGO_URL",
    ];
    const missingConfig = requiredConfig.filter(
      (key) => !process.env[key]?.trim(),
    );

    if (missingConfig.length) {
      throw new Error(
        `Missing environment variables: ${missingConfig.join(", ")}`,
      );
    }

    await connectDB();
    const superUser = await User.findOne({ email: process.env.SUPER_EMAIL });

    if (!superUser) {
      const hashedPassword = await bcryptjs.hash(
        process.env.SUPER_PASSWORD,
        10,
      );
      const newSuperUser = new User({
        username: process.env.SUPER_USERNAME,
        email: process.env.SUPER_EMAIL,
        password: hashedPassword,
        role: "super",
      });

      if (!process.env.MONGO_URL.includes("library_system_demo")) {
        throw new Error("Seeder can only run on the Demo Database!");
      }
      await newSuperUser.save();
      console.log("Super user created successfully");
    } else {
      console.log(`Super user already exists: ${superUser.email}`);
    }
  } catch (error) {
    console.error("Error occurred while seeding super user:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedSuperUser();
