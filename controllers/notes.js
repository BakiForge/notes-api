
let notes = require("../data");
const { randomUUID } = require("node:crypto");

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

    if(String(status).toLowerCase() !== "active" && String(status).toLowerCase() !== "in progress") {
        return res.status(400).json({ success: true, message: "Status must be either active on in progress"});
    }

    let filteredNotes = [...notes];

    filteredNotes = notes.filter((note) => {
        if(String(status).toLowerCase() === note.status.toLowerCase()) {
            return note;
        }
    });

    if(filteredNotes.length < 1) {
        res.status(404).json({ success: false, message: "There are no notes matching your status"});
    }

    res.status(200).json({ success: true, data: filteredNotes });
}

const createNote = (req, res) => {
    const { title, description, status } = req.body;

    let newNotes = [...notes];

    const newNote = {
        id: randomUUID(),
        title,
        description,
        status
    };

    const existingNote = notes.find((note) => {
        return String(note.title).toLowerCase() === String(title).toLowerCase();
    });

    if(existingNote) {
        return res.status(409).json({ success: false, message: `Note with the title: ${title}, already exists` });
    }

    notes.push(newNote)

    res.status(200).json({ success: true, data: newNote});
}

const updateNoteStatus = (req, res) => {
    const { title } = req.query;

    const foundNote = notes.find((note) => {
        return String(note.title).toLowerCase() === String(title).toLowerCase();
    });

    if(!foundNote) {
        return res.status(404).json({ success: false, message: `There is no note with the title: ${title}` });
    }

    const { status } = req.body;

    const newNotes = notes.map((note) => {
        if(String(note.title).toLowerCase() === String(title).toLowerCase()) {
            note.status = status;
        }
        return note;
    });

    res.status(200).json({ success: true, data: newNotes });
}

module.exports = {
    getNotes,
    readNotesOnTitle,
    filterNotes,
    createNote,
    updateNoteStatus
};