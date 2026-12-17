
import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";

import User from "../models/User.js";
import Course from "../models/Course.js";

const seedData = async () => {
  try {
    await connectDB();

    // Remove only our sample records
    await Course.deleteMany({
      title: {
        $in: ["JavaScript Basics", "Node.js Backend"]
      }
    });

    await User.deleteMany({
      email: {
        $in: [
          "instructor1@example.com",
          "instructor2@example.com",
          "student1@example.com",
          "student2@example.com"
        ]
      }
    });

    // Create 2 instructors and 2 students
    const users = await User.create([
      {
        name: "Instructor One",
        email: "instructor1@example.com",
        passwordHash: "Instructor@123",
        role: "instructor"
      },
      {
        name: "Instructor Two",
        email: "instructor2@example.com",
        passwordHash: "Instructor@123",
        role: "instructor"
      },
      {
        name: "Student One",
        email: "student1@example.com",
        passwordHash: "Student@123",
        role: "student"
      },
      {
        name: "Student Two",
        email: "student2@example.com",
        passwordHash: "Student@123",
        role: "student"
      }
    ]);

    const instructor1 = users[0];
    const instructor2 = users[1];

    // Create 2 courses
    await Course.create([
      {
        title: "JavaScript Basics",
        description: "Learn JavaScript fundamentals.",
        instructorId: instructor1._id,
        isPublished: true
      },
      {
        title: "Node.js Backend",
        description: "Learn backend development with Node.js.",
        instructorId: instructor2._id,
        isPublished: true
      }
    ]);

    console.log("Seed data inserted successfully!");
    console.log("2 Instructors, 2 Students and 2 Courses created.");
  } catch (error) {
    console.error("Seed Error:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

seedData();
