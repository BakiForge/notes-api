
const notes = require("./data");

const checkNoteExists = (req, res, next) => {
    const { title } = req.query;

    const foundNote = notes.find((note) => {
        return String(note.title).toLowerCase() === String(title).toLowerCase();
    });

    if(!foundNote) {
        return res.status(404).json({ success: false, message: `There is no note with the title: ${title}` });
    }

    next();
}

module.exports = checkNoteExists;