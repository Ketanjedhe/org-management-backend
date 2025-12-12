import express from "express";
import * as OrgController from "../controllers/org.controller.js";
import { auth } from "../middlewares/auth.js";

const router = express.Router();

router.post("/create", OrgController.createOrg);
router.get("/get", OrgController.getOrg);
router.put("/update", auth, OrgController.updateOrg);
router.delete("/delete", auth, OrgController.deleteOrg);

export default router;
