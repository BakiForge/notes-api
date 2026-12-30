
const express = require("express");
const app = express();

const notesRouter = require("./routes/notes");

app.use(express.urlencoded({ extended: false }));

app.use(express.json());

app.use("/api/notes", notesRouter);

app.listen(5000, () => {
    console.log("The server is listening on port 5000 ...");
});