import { nanoid } from "nanoid";
import notes from "../notes.js";
import InvariantError from "../../../exceptions/invariant-error.js";
import response from "../../../utils/response.js";

export const createNote = (req, res, next) => {
  const { title = "untitled", tags, body } = req.body;
  const id = nanoid(16);
  const timeStamp = new Date().toISOString();

  const newNote = {
    title,
    tags,
    body,
    id,
    createdAt: timeStamp,
    updatedAt: timeStamp,
  };
  notes.push(newNote);

  const isSuccess = notes.filter((note) => note.id === id).length > 0;

  if (!isSuccess) {
    return next(new InvariantError("Catatan gagal di tambahkan"));
  }

  return response(res, 201, "Catatan berhasil ditambahkan", { noteId: id });
};

export const getNotes = (req, res) => {
  const { title = "" } = req.query;

  if (title !== "") {
    const note = notes.filter((note) => note.title === title);
    return response(res, 200, "success", { notes: note });
  }

  return response(res, 200, "success", { notes: notes });
};

export const getNoteById = (req, res) => {
  const { id } = req.params;
  const note = notes.find((n) => n.id === id);

  if (note) {
    return res.json({
      status: "success",
      data: { note },
    });
  }

  return res.status(404).json({
    status: "fail",
    message: "Catatan tidak ditemukan",
  });
};

export const editNoteById = (req, res) => {
  const { id } = req.params;
  const { title, tags, body } = req.body;
  const updatedAt = new Date().toISOString();

  const idx = notes.findIndex((n) => n.id === id);
  if (idx !== -1) {
    notes[idx] = { ...notes[idx], title, tags, body, updatedAt };
    return res.json({
      status: "success",
      message: "Catatan berhasil diperbarui",
    });
  }

  return res.status(404).json({
    status: "fail",
    message: "Gagal memperbarui catatan. Id tidak ditemukan",
  });
};

export const deleteNoteById = (req, res) => {
  const { id } = req.params;
  const idx = notes.findIndex((n) => n.id === id);

  if (idx !== -1) {
    notes.splice(idx, 1);
    return res.json({
      status: "success",
      message: "Catatan berhasil dihapus",
    });
  }

  return res.status(404).json({
    status: "fail",
    message: "Catatan gagal dihapus. Id tidak ditemukan",
  });
};
