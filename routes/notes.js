
const express = require("express");
const router = express.Router();
const { checkStatusReqBody, checkStatusParams} = require("../checkStatus-middleware");

const { 
    getNotes,
    readNotesOnTitle,
    filterNotes,
    createNote,
    updateNoteStatus
} = require("../controllers/notes");

router.get("/", getNotes);
router.get("/search", readNotesOnTitle);
router.put("/search", checkStatusReqBody, updateNoteStatus);
router.get("/:status", checkStatusParams, filterNotes);
router.post("/", checkStatusReqBody, createNote);

module.exports = router;