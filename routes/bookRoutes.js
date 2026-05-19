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
    const result = await Book.find({});

    res.json(result);
});

// READ ONE
router.get("/:id", async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.json(book);
});

// UPDATE
router.put("/:id", async (req, res) => {
    const updatedBook = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });

    res.json(updatedBook);
});

// DELETE
router.delete("/:id", async (req, res) => {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    res.json(deletedBook);
})

module.exports = router;