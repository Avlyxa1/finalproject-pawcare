const Appointment = require("../models/Appointment");
const Pet = require("../models/Pet");
const { httpError, escapeRegex, isValidObjectId, getPagination, getSort } = require("../utils/helpers");
const { success } = require("../utils/response");

const ALLOWED_APPOINTMENT_FIELDS = ["pet", "date", "doctor", "complaint", "status", "notes"];
const STATUS_ENUM = ["scheduled", "completed", "cancelled"];

exports.getAppointments = async (req, res, next) => {
  try {
    const { page, limit } = getPagination(req.query.page, req.query.limit);
    const sort = getSort(req.query.sort, ["date", "createdAt"], "date");

    const filter = {};
    if (req.query.status) {
      if (!STATUS_ENUM.includes(req.query.status)) {
        return next(httpError(400, "Status tidak valid"));
      }
      filter.status = req.query.status;
    }
    if (req.query.pet) {
      if (!isValidObjectId(req.query.pet)) {
        return next(httpError(400, "ID hewan tidak valid"));
      }
      filter.pet = req.query.pet;
    }
    if (req.query.date) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(req.query.date)) {
        return next(httpError(400, "Format tanggal tidak valid (YYYY-MM-DD)"));
      }
      const start = new Date(`${req.query.date}T00:00:00+07:00`);
      const end = new Date(start.getTime() + 24 * 60 * 60 * 1000);
      filter.date = { $gte: start, $lt: end };
    }

    const [data, total] = await Promise.all([
      Appointment.find(filter)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .populate("pet", "name species"),
      Appointment.countDocuments(filter),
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

exports.getAppointmentById = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id).populate("pet", "name species");
    if (!appointment) return next(httpError(404, "Janji temu tidak ditemukan"));
    return success(res, 200, appointment);
  } catch (err) {
    next(err);
  }
};

exports.createAppointment = async (req, res, next) => {
  try {
    const fields = {};
    for (const key of ALLOWED_APPOINTMENT_FIELDS) {
      if (req.body[key] !== undefined) fields[key] = req.body[key];
    }
    if (fields.pet) {
      const pet = await Pet.findById(fields.pet);
      if (!pet) return next(httpError(404, "Hewan tidak ditemukan"));
    }
    const appointment = await Appointment.create(fields);
    return success(res, 201, appointment, "Janji temu berhasil dibuat");
  } catch (err) {
    next(err);
  }
};

exports.updateAppointment = async (req, res, next) => {
  try {
    const fields = {};
    for (const key of ALLOWED_APPOINTMENT_FIELDS) {
      if (req.body[key] !== undefined) fields[key] = req.body[key];
    }
    if (fields.pet) {
      const pet = await Pet.findById(fields.pet);
      if (!pet) return next(httpError(404, "Hewan tidak ditemukan"));
    }
    const appointment = await Appointment.findByIdAndUpdate(req.params.id, fields, {
      new: true,
      runValidators: true,
    }).populate("pet", "name species");
    if (!appointment) return next(httpError(404, "Janji temu tidak ditemukan"));
    return success(res, 200, appointment, "Janji temu berhasil diperbarui");
  } catch (err) {
    next(err);
  }
};

exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return next(httpError(404, "Janji temu tidak ditemukan"));
    await Appointment.findByIdAndDelete(req.params.id);
    return success(res, 200, null, "Janji temu berhasil dihapus");
  } catch (err) {
    next(err);
  }
};
