const mongoose = require("mongoose");

const escapeRegex = (text) => {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.statusCode = status;
  }
}

const httpError = (status, message) => {
  throw new HttpError(status, message);
};

const isValidObjectId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};

const getPagination = (page, limit) => {
  const p = Number.isNaN(Number(page)) || Number(page) < 1 ? 1 : Math.floor(Number(page));
  let l = Number.isNaN(Number(limit)) ? 10 : Math.floor(Number(limit));
  if (l < 1) l = 10;
  if (l > 50) l = 50;
  return { page: p, limit: l };
};

const getSort = (sort, whitelist, defaultSort) => {
  if (!sort) return defaultSort;
  const field = String(sort).replace(/^-/, "");
  if (!whitelist.includes(field)) return defaultSort;
  return sort;
};

module.exports = {
  escapeRegex,
  httpError,
  HttpError,
  isValidObjectId,
  getPagination,
  getSort,
};
