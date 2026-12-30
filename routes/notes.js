
const express = require("express");
const router = express.Router();
const { checkStatusReqBody, checkStatusParams} = require("../checkStatus-middleware");

const { 
    getNotes,
    readNotesOnTitle,
    filterNotes,
    createNote
} = require("../controllers/notes");

router.get("/", getNotes);
router.get("/search", readNotesOnTitle);
router.get("/:status", checkStatusParams, filterNotes);
router.post("/", checkStatusReqBody, createNote);

module.exports = router;