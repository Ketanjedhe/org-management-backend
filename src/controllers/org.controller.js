import * as OrgService from "../services/org.service.js";

export const createOrg = async (req, res) => {
  try {
    const org = await OrgService.createOrganization(req.body);
    res.json({ success: true, org });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getOrg = async (req, res) => {
  try {
    const org = await OrgService.getOrganization(req.query.organization_name);
    res.json({ org });
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};

export const updateOrg = async (req, res) => {
  try {
    const org = await OrgService.updateOrganization(req.body);
    res.json({ success: true, org });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteOrg = async (req, res) => {
  try {
    await OrgService.deleteOrganization(req.body.organization_name);
    res.json({ success: true, message: "Organization deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
