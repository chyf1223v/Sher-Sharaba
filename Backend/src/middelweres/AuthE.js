const jwt = require("jsonwebtoken");

const ensureAuthenticated = (req, res, next) => {
  const auth = req.headers["authorization"];
  if (!auth) {
    return res.status(401).json({ message: "Unauthorized, jwt token is required" });
  }
  
  // Bearer token extract karo
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : auth;
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch(err) {
    return res.status(401).json({ message: "Invalid jwt token" });
  }
}
module.exports = ensureAuthenticated;