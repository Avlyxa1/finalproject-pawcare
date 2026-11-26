const express = require("express");
const router = express.Router();
const appointmentController = require("../controllers/appointment.controller");
const validateObjectId = require("../middlewares/validateObjectId");

router.get("/", appointmentController.getAppointments);
router.get("/:id", validateObjectId, appointmentController.getAppointmentById);
router.post("/", appointmentController.createAppointment);
router.put("/:id", validateObjectId, appointmentController.updateAppointment);
router.delete("/:id", validateObjectId, appointmentController.deleteAppointment);

module.exports = router;
