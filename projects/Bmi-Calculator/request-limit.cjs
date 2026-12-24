const { rateLimit } = require("express-rate-limit");

// Per-process limit. Independent instances have independent counters.
module.exports = rateLimit({
  windowMs: 60_000,
  limit: 120,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skip: req => req.method === "OPTIONS",
});
