import User from "../models/user.model.js";

export const findUserByPhone = async (phone) => await User.findOne({ phone });
export const createUser = async (data) => await User.create(data);
export const updateUserById = async (id, data) =>
  await User.findByIdAndUpdate(id, data, { new: true });
