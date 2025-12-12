import Organization from "../models/Organization.js";
import AdminUser from "../models/AdminUser.js";
import bcrypt from "bcrypt";
import mongoose from "mongoose";

export const createOrganization = async ({ organization_name, email, password }) => {
  
  const exists = await Organization.findOne({ organization_name });
  if (exists) throw new Error("Organization already exists");

  const hashed = await bcrypt.hash(password, 10);

  const admin = await AdminUser.create({
    email,
    password: hashed
  });

  const collection_name = `org_${organization_name.toLowerCase()}`;

  mongoose.connection.createCollection(collection_name);

  const org = await Organization.create({
    organization_name,
    collection_name,
    admin_user: admin._id,
  });

  admin.organization = org._id;
  await admin.save();

  return org;
};

export const getOrganization = async (organization_name) => {
  const org = await Organization.findOne({ organization_name });
  if (!org) throw new Error("Organization not found");
  return org;
};

export const updateOrganization = async ({ organization_name, email, password }) => {
  const org = await Organization.findOne({ organization_name });
  if (!org) throw new Error("Organization not found");

  const newCollectionName = `org_${organization_name.toLowerCase()}_updated`;

  mongoose.connection.createCollection(newCollectionName);

  const admin = await AdminUser.findById(org.admin_user);
  admin.email = email;
  admin.password = await bcrypt.hash(password, 10);
  await admin.save();

  org.collection_name = newCollectionName;
  await org.save();

  return org;
};

export const deleteOrganization = async (organization_name) => {
  const org = await Organization.findOne({ organization_name });

  if (!org) throw new Error("Organization not found");

  await mongoose.connection.dropCollection(org.collection_name);

  await AdminUser.findByIdAndDelete(org.admin_user);
  await Organization.deleteOne({ organization_name });

  return true;
};
