const router = require('express').Router();
const Book = require("../models/Book.js");

// CREATE
router.post("/", async (req, res) => {
    try {
        const newBook = await Book.create(req.body);
        res.status(201).json(newBook);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ ALL
router.get("/", async (req, res) => {
    try {
        const result = await Book.find({});

        res.json(result);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ ONE
router.get("/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        res.json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE
router.put("/:id", async (req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });

        res.json(updatedBook);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE
router.delete("/:id", async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        res.json(deletedBook);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;