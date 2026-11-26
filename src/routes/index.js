const express = require("express");
const router = express.Router();

router.get("/health", (req, res) => {
  return res.status(200).json({ success: true, data: { status: "ok" } });
});

router.use("/stats", require("./stats.routes"));
router.use("/owners", require("./owner.routes"));
router.use("/pets", require("./pet.routes"));
router.use("/appointments", require("./appointment.routes"));

module.exports = router;
