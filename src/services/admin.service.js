import AdminUser from "../models/AdminUser.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const adminLogin = async ({ email, password }) => {
  const admin = await AdminUser.findOne({ email }).populate("organization");
  if (!admin) throw new Error("Invalid credentials");

  const match = await bcrypt.compare(password, admin.password);
  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign(
    {
      admin_id: admin._id,
      org_id: admin.organization._id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  );

  return { token };
};
