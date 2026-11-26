const Owner = require("../models/Owner");
const Pet = require("../models/Pet");
const { httpError, escapeRegex, isValidObjectId, getPagination, getSort } = require("../utils/helpers");
const { success } = require("../utils/response");

const ALLOWED_OWNER_FIELDS = ["name", "phone", "email", "address"];

exports.getOwners = async (req, res, next) => {
  try {
    const { page, limit } = getPagination(req.query.page, req.query.limit);
    const sort = getSort(req.query.sort, ["name", "createdAt"], "-createdAt");

    const filter = {};
    if (req.query.search) {
      const regex = new RegExp(escapeRegex(req.query.search), "i");
      filter.$or = [{ name: regex }, { phone: regex }, { email: regex }];
    }

    const [data, total] = await Promise.all([
      Owner.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
      Owner.countDocuments(filter),
    ]);

    return success(res, 200, data, null, {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    next(err);
  }
};

exports.getOwnerById = async (req, res, next) => {
  try {
    const owner = await Owner.findById(req.params.id);
    if (!owner) return next(httpError(404, "Owner tidak ditemukan"));
    return success(res, 200, owner);
  } catch (err) {
    next(err);
  }
};

exports.createOwner = async (req, res, next) => {
  try {
    const fields = {};
    for (const key of ALLOWED_OWNER_FIELDS) {
      if (req.body[key] !== undefined) fields[key] = req.body[key];
    }
    const owner = await Owner.create(fields);
    return success(res, 201, owner, "Owner berhasil dibuat");
  } catch (err) {
    next(err);
  }
};

exports.updateOwner = async (req, res, next) => {
  try {
    const fields = {};
    for (const key of ALLOWED_OWNER_FIELDS) {
      if (req.body[key] !== undefined) fields[key] = req.body[key];
    }
    const owner = await Owner.findByIdAndUpdate(req.params.id, fields, {
      new: true,
      runValidators: true,
    });
    if (!owner) return next(httpError(404, "Owner tidak ditemukan"));
    return success(res, 200, owner, "Owner berhasil diperbarui");
  } catch (err) {
    next(err);
  }
};

exports.deleteOwner = async (req, res, next) => {
  try {
    const owner = await Owner.findById(req.params.id);
    if (!owner) return next(httpError(404, "Owner tidak ditemukan"));
    const petCount = await Pet.countDocuments({ owner: req.params.id });
    if (petCount > 0) {
      return next(
        httpError(409, "Owner tidak dapat dihapus karena masih memiliki hewan peliharaan")
      );
    }
    await Owner.findByIdAndDelete(req.params.id);
    return success(res, 200, null, "Owner berhasil dihapus");
  } catch (err) {
    next(err);
  }
};
