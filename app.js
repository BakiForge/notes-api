
const express = require("express");
const app = express();

const notesRouter = require("./routes/notes");
const authRouter = require("./routes/auth");
const logger = require("./logger-middleware");

app.use(express.urlencoded({ extended: false }));

app.use(express.json());

app.use(logger);

app.use("/api/notes", notesRouter);
app.use("/api/auth", authRouter);

app.listen(5000, () => {
    console.log("The server is listening on port 5000 ...");
});