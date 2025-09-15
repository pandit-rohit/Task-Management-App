import express from "express";
import { createNote ,getAllNotes, updateNote,deleteNote } from "../controllers/NoteController.js";
const router = express.Router();

router.post("/create-note", createNote);
router.get("/get-notes", getAllNotes);
router.put("/update-note/:id", updateNote);
router.delete("/delete-note/:id", deleteNote);
export default router;

