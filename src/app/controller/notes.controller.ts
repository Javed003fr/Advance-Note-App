import express, { Request, Response } from "express";
import { Note } from "../models/notes.models";
import { User } from "../models/user.model";

export const notesRoute = express.Router();

notesRoute.post("/create-note", async (req: Request, res: Response) => {
  const body = req.body;

  // approach -1 of creating a data
  // const myNote = new Note({
  //   title: "Learning Mongoose",
  //   tags: {
  //     label: "database",
  //   },
  // });

  // await myNote.save();

  // Approach - 2:
  const note = await Note.create(body);

  res.status(201).json({
    success: true,
    message: "Note created successfully.",
    note,
  });
});

notesRoute.get("/", async (req: Request, res: Response) => {
  const notes = await Note.find().populate("user");

  res.status(201).json({
    success: true,
    message: "All Note get successfully.",
    notes,
  });
});

notesRoute.get("/:noteId", async (req: Request, res: Response) => {
  const noteId = req.params.noteId;
  const note = await Note.findById(noteId);

  res.status(201).json({
    success: true,
    message: "Note created successfully.",
    note,
  });
});

notesRoute.delete("/:noteId", async (req: Request, res: Response) => {
  const noteId = req.params.noteId;

  const note = await Note.findByIdAndDelete(noteId);
  // const note = await Note.findOneAndDelete(noteId);
  // const note = await Note.deleteOne(noteId);

  res.status(201).json({
    success: true,
    message: "Note Deleted successfully.",
    note,
  });
});

notesRoute.patch("/:noteId", async (req: Request, res: Response) => {
  const noteId = req.params.noteId;
  const updatedbody = req.body;
  const note = await Note.findByIdAndUpdate(noteId, updatedbody, { new: true });
  //const note = await Note.findOneAndUpdate({ _id: noteId }, updatedbody, {
  //  new: true,
  //});  // another way to get and update any id/item.
  //const note = await Note.updateOne({_id: noteId}, updatedbody, {new: true}) // it's a way to get and update an id/item

  res.status(201).json({
    success: true,
    message: "Note Updated successfully.",
    note,
  });
});
