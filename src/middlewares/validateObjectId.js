const mongoose = require("mongoose");
const { httpError } = require("../utils/helpers");

const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return next(httpError(400, "ID tidak valid"));
  }
  next();
};

module.exports = validateObjectId;
