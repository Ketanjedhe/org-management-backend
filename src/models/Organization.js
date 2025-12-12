import mongoose from "mongoose";

const OrgSchema = new mongoose.Schema({
  organization_name: { type: String, required: true, unique: true },
  collection_name: { type: String, required: true },
  admin_user: { type: mongoose.Schema.Types.ObjectId, ref: "AdminUser" },
});

export default mongoose.model("Organization", OrgSchema);
