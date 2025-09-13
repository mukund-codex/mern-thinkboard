import Note from "../models/Note.js";

export async function getAllNotes(_, res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 }); // Sort by newest first -1 for descending order & 1 for ascending order
        res.status(200).json(notes);
    }catch (error) {
        console.error("Error in getAllNotes:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export async function createNote(req, res) {
    try {
        const { title, content } = req.body;
        const newNote = new Note({ title, content });

        const savedNote = await newNote.save();
        res.status(201).json({ message: "Note created successfully.", note: savedNote });

    } catch (error) {
        console.error("Error in createNote:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function updateNote(req, res) {
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id, 
            {title, content}, 
            {new: true}
        );
        if (!updatedNote) return res.status(404).json({ message: "Note not found." });

        res.status(200).json({ message: "Note updated successfully.", note: { _id: req.params.id, title, content } });
    } catch (error) {
        console.error("Error in update note:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function deleteNote(req, res) {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if (!deletedNote) return res.status(404).json({ message: "Note not found." });

        res.status(200).json({ message: "Note deleted successfully." });
    } catch (error) {
        console.error("Error in delete note:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

export async function getNoteById(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({ message: "Note not found." });
        
        res.status(200).json(note);
    } catch (error) {
        console.error("Error in getNoteById:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}
