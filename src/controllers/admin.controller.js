import * as AdminService from "../services/admin.service.js";

export const login = async (req, res) => {
  try {
    const response = await AdminService.adminLogin(req.body);
    res.json(response);
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};
