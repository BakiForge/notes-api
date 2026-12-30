
const express = require("express");
const router = express.Router();

const { 
    getNotes,
    readNotesOnTitle,
    filterNotes,
    createNote
} = require("../controllers/notes");

router.get("/", getNotes);
router.get("/search", readNotesOnTitle);
router.get("/:status", filterNotes);
router.post("/", createNote);

module.exports = router;