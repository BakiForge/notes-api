
const adminPassword = "admin123";

const allowAccess = (req, res, next) => {
    const { password } = req.query;

    if(String(password).toLowerCase() !== adminPassword) {
        return res.status(401).json({ success: false, message: "The password is not correct" });
    }

    next();
}

module.exports = allowAccess;