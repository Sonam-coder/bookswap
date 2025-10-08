const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
  try {
    const { title, author, condition, imageUrl, description } = req.body;
    const book = await Book.create({ owner: req.user._id, title, author, condition, imageUrl, description });
    res.json(book);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/', auth, async (req, res) => {
  try {
    const books = await Book.find().populate('owner', 'name email');
    res.json(books);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/me', auth, async (req, res) => {
  try {
    const books = await Book.find({ owner: req.user._id });
    res.json(books);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: 'Not found' });
    if (!book.owner.equals(req.user._id)) return res.status(403).json({ error: 'Unauthorized' });
    await book.remove();
    res.json({ success: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
