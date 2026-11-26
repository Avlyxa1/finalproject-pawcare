const express = require("express");
const router = express.Router();
const ownerController = require("../controllers/owner.controller");
const validateObjectId = require("../middlewares/validateObjectId");

router.get("/", ownerController.getOwners);
router.get("/:id", validateObjectId, ownerController.getOwnerById);
router.post("/", ownerController.createOwner);
router.put("/:id", validateObjectId, ownerController.updateOwner);
router.delete("/:id", validateObjectId, ownerController.deleteOwner);

module.exports = router;
