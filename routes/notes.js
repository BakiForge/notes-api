
const express = require("express");
const router = express.Router();
const { checkStatusReqBody, checkStatusParams} = require("../checkStatus-middleware");
const checkNoteExists = require("../checkNoteExists-middleware");

const { 
    getNotes,
    readNotesOnTitle,
    filterNotes,
    createNote,
    updateNoteStatus,
    deleteNote
} = require("../controllers/notes");

router.get("/", getNotes);
router.get("/search", readNotesOnTitle);
router.put("/search", [checkNoteExists, checkStatusReqBody], updateNoteStatus);
router.delete("/search", checkNoteExists, deleteNote);
router.get("/:status", checkStatusParams, filterNotes);
router.post("/", checkStatusReqBody, createNote);

module.exports = router;