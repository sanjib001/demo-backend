import express from 'express'

import { getAllSevices, getServiceByID, createServices, updateServiceByID, deleteServiceByID} from '../controller/services.js'

const router = express.Router();

router.get("/", getAllSevices)
router.get("/:id", getServiceByID)
router.post("/", createServices)
router.put("/:id", updateServiceByID)
router.delete("/:id", deleteServiceByID)


export default router;

