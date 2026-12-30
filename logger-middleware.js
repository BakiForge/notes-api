
const logger = (req, res, next) => {
    const httpMethod = req.method;
    const url = req.url;
    const time = new Date().toDateString();

    console.log(httpMethod, url, time);
    next();
}

module.exports = logger;