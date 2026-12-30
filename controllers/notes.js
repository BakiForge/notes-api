
const notes = require("../data");

const getNotes = (req, res) => {
    res.status(200).json({ success: true, data: notes});
}

const readNotesOnTitle = (req, res) => {
    const title = req.query.title;

    if(notes.length < 1) {
        return res.status(404).json({ success: false, message: "There are no saved notes"});
    }

    const matchingNote = notes.find((note) => {
        return String(note.title) === title;
    });

    if(!matchingNote) {
        return res.status(404).json({ success: false, message: `There is no note with the title: ${title}`});
    }

    res.status(200).json({ success: true, data: matchingNote });
}

const filterNotes = (req, res) => {
    const { status } = req.params;

    let filteredNotes = [...notes];

    filteredNotes = notes.filter((note) => {
        if(status.toLowerCase() === note.status) {
            return note;
        }
    });

    if(filteredNotes.length < 1) {
        res.status(404).json({ success: false, message: "There are no notes matching your status"});
    }

    res.status(200).json({ success: true, data: filteredNotes });
}

module.exports = {
    getNotes,
    readNotesOnTitle,
    filterNotes
};