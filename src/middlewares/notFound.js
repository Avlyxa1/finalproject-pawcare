const { httpError } = require("../utils/helpers");

const notFound = (req, res, next) => {
  next(httpError(404, "Resource tidak ditemukan"));
};

module.exports = notFound;
