
const express = require("express");
const router = express.Router();

const { 
    getNotes,
    readNotesOnTitle,
    filterNotes
} = require("../controllers/notes");

router.get("/", getNotes);
router.get("/search", readNotesOnTitle);
router.get("/:status", filterNotes);

module.exports = router;