const Pet = require("../models/Pet");
const Owner = require("../models/Owner");
const Appointment = require("../models/Appointment");
const { success } = require("../utils/response");

const toWIB = (date) => new Date(date.getTime() + 7 * 60 * 60 * 1000);

const startOfWIBDay = (date) => {
  const wib = toWIB(date);
  const y = wib.getUTCFullYear();
  const m = wib.getUTCMonth();
  const d = wib.getUTCDate();
  return new Date(Date.UTC(y, m, d, 0, 0, 0) - 7 * 60 * 60 * 1000);
};

const startOfWIBMonth = (date) => {
  const wib = toWIB(date);
  const y = wib.getUTCFullYear();
  const m = wib.getUTCMonth();
  return new Date(Date.UTC(y, m, 1, 0, 0, 0) - 7 * 60 * 60 * 1000);
};

const endOfWIBMonth = (date) => {
  const wib = toWIB(date);
  const y = wib.getUTCFullYear();
  const m = wib.getUTCMonth();
  return new Date(Date.UTC(y, m + 1, 1, 0, 0, 0) - 7 * 60 * 60 * 1000);
};

exports.getStats = async (req, res, next) => {
  try {
    const [totalPets, totalOwners] = await Promise.all([
      Pet.countDocuments(),
      Owner.countDocuments(),
    ]);

    const todayStart = startOfWIBDay(new Date());
    const todayEnd = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
    const monthStart = startOfWIBMonth(new Date());
    const monthEnd = endOfWIBMonth(new Date());

    const [todayAppointments, completedThisMonth] = await Promise.all([
      Appointment.countDocuments({
        status: "scheduled",
        date: { $gte: todayStart, $lt: todayEnd },
      }),
      Appointment.countDocuments({
        status: "completed",
        date: { $gte: monthStart, $lt: monthEnd },
      }),
    ]);

    const speciesBreakdown = await Pet.aggregate([
      { $group: { _id: "$species", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $project: { _id: 0, species: "$_id", count: 1 } },
    ]);

    return success(res, 200, {
      totalPets,
      totalOwners,
      todayAppointments,
      completedThisMonth,
      speciesBreakdown,
    }, "Statistik berhasil diambil");
  } catch (err) {
    next(err);
  }
};
