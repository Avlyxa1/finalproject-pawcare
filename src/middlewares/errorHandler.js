const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = "Terjadi kesalahan pada server";

  if (err.name === "ValidationError") {
    statusCode = 400;
    const messages = Object.values(err.errors).map((e) => e.message);
    message = messages.join(". ");
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "ID tidak valid";
  } else if (err.code === 11000) {
    statusCode = 409;
    message = "Email sudah terdaftar";
  } else if (err.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Format JSON tidak valid";
  } else if (err.statusCode) {
    statusCode = err.statusCode;
    message = err.message || message;
  }

  console.error(err);

  return res.status(statusCode).json({ success: false, message });
};

module.exports = errorHandler;
