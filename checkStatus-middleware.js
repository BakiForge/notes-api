
const checkStatusReqBody = (req, res, next) => {
    const { status } = req.body;

    if(String(status).toLowerCase() !== "active" && String(status).toLowerCase() !== "in progress") {
        return res.status(400).json({ success: false, message: "Status must be either active or in progress"});
    }
    next();
}

const checkStatusParams = (req, res, next) => {
    const { status } = req.params;

    if(String(status).toLowerCase() !== "active" && String(status).toLowerCase() !== "in progress") {
        return res.status(400).json({ success: true, message: "Status must be either active or in progress"});
    }
    next();
}



module.exports = { checkStatusReqBody, checkStatusParams};