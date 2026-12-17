
import User from "../models/User.js";

export const createUser = async (userData) => {
  const { name, email, password, role } = userData;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error("User already exists");
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create({
    name,
    email,
    passwordHash: password,
    role
  });

  const safeUser = user.toObject();
  delete safeUser.passwordHash;

  return safeUser;
};

export const getAllUsers = async () => {
  return User.find().select("-passwordHash -password");
};

export const getUserById = async (userId) => {
  const user = await User.findById(userId).select("-passwordHash -password");

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

export const updateUser = async (userId, updateData) => {
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  const allowedFields = ["name", "email", "role", "isActive"];

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      user[field] = updateData[field];
    }
  }

  if (updateData.password) {
    user.passwordHash = updateData.password;
  }

  await user.save();

  const safeUser = user.toObject();
  delete safeUser.passwordHash;

  return safeUser;
};

export const deleteUser = async (userId) => {
  const user = await User.findByIdAndDelete(userId);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};
