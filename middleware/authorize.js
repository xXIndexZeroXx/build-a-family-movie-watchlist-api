// parents edit any list, children only their own.
export function authorizeModification(req, res, next) {
  const { id, role } = req.user;

  if (role === "parent") {
    return next();
  }

  if (role === "child" && String(req.params.userId) === String(id)) {
    return next();
  }

  return res.status(403).json({ error: "Access denied" });
}
