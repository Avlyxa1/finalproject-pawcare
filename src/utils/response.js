const success = (res, statusCode, data, message, meta) => {
  const body = { success: true, data };
  if (meta !== undefined) body.meta = meta;
  if (message !== undefined) body.message = message;
  return res.status(statusCode).json(body);
};

const error = (res, statusCode, message) => {
  return res.status(statusCode).json({ success: false, message });
};

module.exports = { success, error };
