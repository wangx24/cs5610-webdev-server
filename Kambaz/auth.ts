// requireUser / requireFaculty send 401/403 and return null on failure.
export const isFaculty = (user) =>
  user?.role === "FACULTY" || user?.role === "ADMIN";

export function requireUser(req, res) {
  const currentUser = req.session["currentUser"];
  if (!currentUser) {
    res.status(401).json({ message: "Please sign in first." });
    return null;
  }
  return currentUser;
}

export function requireFaculty(req, res) {
  const currentUser = requireUser(req, res);
  if (!currentUser) return null;
  if (!isFaculty(currentUser)) {
    res.status(403).json({ message: "Only faculty can do this." });
    return null;
  }
  return currentUser;
}
