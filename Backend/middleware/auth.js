const jwt = require("jsonwebtoken")

module.exports = function (req, res, next) {
  const token = req.headers.authorization

  if (!token) {
    return res.status(401).json({ msg: "No token provided" })
  }

  try {
    const decoded = jwt.verify(token, "secretkey")
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" })
  }
}
