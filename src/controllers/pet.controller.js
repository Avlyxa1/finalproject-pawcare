const Pet = require("../models/Pet");
const Owner = require("../models/Owner");
const Appointment = require("../models/Appointment");
const { httpError, escapeRegex, isValidObjectId, getPagination, getSort } = require("../utils/helpers");
const { success } = require("../utils/response");

const ALLOWED_PET_FIELDS = ["name", "species", "breed", "age", "gender", "owner"];
const SPECIES_ENUM = ["kucing", "anjing", "kelinci", "burung", "lainnya"];

exports.getPets = async (req, res, next) => {
  try {
    const { page, limit } = getPagination(req.query.page, req.query.limit);
    const sort = getSort(req.query.sort, ["name", "age", "createdAt"], "-createdAt");

    const filter = {};
    if (req.query.search) {
      const regex = new RegExp(escapeRegex(req.query.search), "i");
      filter.$or = [{ name: regex }, { breed: regex }];
    }
    if (req.query.species) {
      if (!SPECIES_ENUM.includes(req.query.species)) {
        return next(httpError(400, "Species tidak valid"));
      }
      filter.species = req.query.species;
    }
    if (req.query.owner) {
      if (!isValidObjectId(req.query.owner)) {
        return next(httpError(400, "ID owner tidak valid"));
      }
      filter.owner = req.query.owner;
    }

    const [data, total] = await Promise.all([
      Pet.find(filter)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .populate("owner", "name phone"),
      Pet.countDocuments(filter),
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

exports.getPetById = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id).populate("owner", "name phone");
    if (!pet) return next(httpError(404, "Hewan tidak ditemukan"));
    return success(res, 200, pet);
  } catch (err) {
    next(err);
  }
};

exports.createPet = async (req, res, next) => {
  try {
    const fields = {};
    for (const key of ALLOWED_PET_FIELDS) {
      if (req.body[key] !== undefined) fields[key] = req.body[key];
    }
    if (fields.owner) {
      const owner = await Owner.findById(fields.owner);
      if (!owner) return next(httpError(404, "Pemilik tidak ditemukan"));
    }
    const pet = await Pet.create(fields);
    return success(res, 201, pet, "Hewan berhasil dibuat");
  } catch (err) {
    next(err);
  }
};

exports.updatePet = async (req, res, next) => {
  try {
    const fields = {};
    for (const key of ALLOWED_PET_FIELDS) {
      if (req.body[key] !== undefined) fields[key] = req.body[key];
    }
    if (fields.owner) {
      const owner = await Owner.findById(fields.owner);
      if (!owner) return next(httpError(404, "Pemilik tidak ditemukan"));
    }
    const pet = await Pet.findByIdAndUpdate(req.params.id, fields, {
      new: true,
      runValidators: true,
    }).populate("owner", "name phone");
    if (!pet) return next(httpError(404, "Hewan tidak ditemukan"));
    return success(res, 200, pet, "Hewan berhasil diperbarui");
  } catch (err) {
    next(err);
  }
};

exports.deletePet = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return next(httpError(404, "Hewan tidak ditemukan"));
    const appointmentCount = await Appointment.countDocuments({ pet: req.params.id });
    if (appointmentCount > 0) {
      return next(
        httpError(409, "Hewan tidak dapat dihapus karena masih memiliki janji temu")
      );
    }
    await Pet.findByIdAndDelete(req.params.id);
    return success(res, 200, null, "Hewan berhasil dihapus");
  } catch (err) {
    next(err);
  }
};
