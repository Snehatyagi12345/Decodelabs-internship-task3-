// ─────────────────────────────────────────────
//  Request Logger Middleware
//  DecodeLabs Project 3 · Batch 2026
// ─────────────────────────────────────────────

const logger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  res.on('finish', () => {
    const status = res.statusCode;
    const color  = status >= 500 ? '\x1b[31m'
                 : status >= 400 ? '\x1b[33m'
                 : status >= 200 ? '\x1b[32m'
                 : '\x1b[36m';
    console.log(`${color}[${timestamp}] ${req.method.padEnd(6)} ${req.originalUrl} → ${status}\x1b[0m`);
  });
  next();
};

module.exports = logger;
