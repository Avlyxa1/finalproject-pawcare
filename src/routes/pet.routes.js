const express = require("express");
const router = express.Router();
const petController = require("../controllers/pet.controller");
const validateObjectId = require("../middlewares/validateObjectId");

router.get("/", petController.getPets);
router.get("/:id", validateObjectId, petController.getPetById);
router.post("/", petController.createPet);
router.put("/:id", validateObjectId, petController.updatePet);
router.delete("/:id", validateObjectId, petController.deletePet);

module.exports = router;
