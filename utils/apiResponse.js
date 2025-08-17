const ok = (res, data = {}, message = "OK") =>
  res.status(200).json({ success: true, message, data });

const created = (res, data = {}, message = "Created") =>
  res.status(201).json({ success: true, message, data });

const fail = (
  res,
  code = 400,
  message = "Bad Request",
  details = null
) => res.status(code).json({ success: false, message, details });

module.exports = {
  ok,
  created,
  fail,
}