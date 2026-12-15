const ROLES = { USER: 1, ADMIN: 2 };

function requireLogin(req, res, next) {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({ error: 'Please log in' });
  }
  return next();
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.session || !allowedRoles.includes(req.session.role)) {
      return res.status(403).json({ error: 'You are not authorized to perform this action.' });
    }
    return next();
  };
}

module.exports = { ROLES, requireLogin, requireRole };
