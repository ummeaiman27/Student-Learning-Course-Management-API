
import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";

import User from "../models/User.js";
import Course from "../models/Course.js";

const seedData = async () => {
  try {
    await connectDB();

    // Create sample users only if they do not already exist
    const sampleUsers = [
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
      },
      {
        name: "Admin",
        email: "admin@example.com",
        passwordHash: "Admin@123",
        role: "admin"
      }
    ];

    for (const userData of sampleUsers) {
      const existingUser = await User.findOne({
        email: userData.email
      });

      if (!existingUser) {
        await User.create(userData);
        console.log(`Created user: ${userData.email}`);
      } else {
        console.log(`User already exists: ${userData.email}`);
      }
    }

    // Find instructors for course creation
    const instructor1 = await User.findOne({
      email: "instructor1@example.com"
    });

    const instructor2 = await User.findOne({
      email: "instructor2@example.com"
    });

    // Create courses only if they do not already exist
    const sampleCourses = [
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
    ];

    for (const courseData of sampleCourses) {
      const existingCourse = await Course.findOne({
        title: courseData.title
      });

      if (!existingCourse) {
        await Course.create(courseData);
        console.log(`Created course: ${courseData.title}`);
      } else {
        console.log(`Course already exists: ${courseData.title}`);
      }
    }

    console.log("Seed process completed successfully!");

  } catch (error) {
    console.error("Seed Error:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

seedData();
