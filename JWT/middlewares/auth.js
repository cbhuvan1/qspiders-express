const jwt = require("jsonwebtoken")

const JWT_SECRET = "mysecret"

//? protectroutes

exports.protect = (req, res, next) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({ message: "Not logged in" })
    }

    try {
        const decoded = jwt.verify(token, "mysecret")
        req.user = decoded   // VERY IMPORTANT
        next()
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" })
    }
}

//? Role based access control
exports.authorise = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden" })
        }
        next()
    }
}