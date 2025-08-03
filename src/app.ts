import express, { Application, Request, Response } from "express";
import { model, Schema } from "mongoose";
import { Note } from "./app/models/notes.models";
import { notesRoute } from "./app/controller/notes.controller";
import { User } from "./app/models/user.model";
import { usersRoute } from "./app/controller/user.controller";

const app: Application = express();

app.use(express.json());

app.use("/notes", notesRoute);
app.use("/users", usersRoute);

app.get("/", (req: Request, res: Response) => {
  res.send("Welcome to Note App.");
});

export default app;
