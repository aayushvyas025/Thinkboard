import express from "express";
import apiRoutes from "#constant/routes.constant";
import {
  fetchNotes,
  fetchNoteById,
  createNote,
  updateNote,
  deleteNote,
} from "#controller/notes/notes.controller";

const { NOTES, GET_ID } = apiRoutes;

const NOTE_ID = NOTES + GET_ID;

const router = express.Router();

router.get(NOTES, fetchNotes);
router.get(NOTE_ID, fetchNoteById);
router.post(NOTES, createNote);
router.put(NOTE_ID, updateNote);
router.delete(NOTE_ID, deleteNote);

export default router;
