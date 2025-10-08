const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const BookRequest = require('../models/BookRequest');
const auth = require('../middleware/auth');

router.post('/:bookId', auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.bookId);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    if (book.owner.equals(req.user._id)) return res.status(400).json({ error: 'Cannot request your own book' });
    const existing = await BookRequest.findOne({ book: book._id, requester: req.user._id, status: 'pending' });
    if (existing) return res.status(400).json({ error: 'Request already pending' });
    const request = await BookRequest.create({
      book: book._id,
      requester: req.user._id,
      owner: book.owner,
      message: req.body.message || ''
    });
    res.json(request);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/incoming', auth, async (req, res) => {
  try {
    const incoming = await BookRequest.find({ owner: req.user._id }).populate('book requester', 'title name email');
    res.json(incoming);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.get('/mine', auth, async (req, res) => {
  try {
    const mine = await BookRequest.find({ requester: req.user._id }).populate('book owner', 'title name');
    res.json(mine);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

router.post('/:id/respond', auth, async (req, res) => {
  try {
    const { action } = req.body;
    const r = await BookRequest.findById(req.params.id);
    if (!r) return res.status(404).json({ error: 'Not found' });
    if (!r.owner.equals(req.user._id)) return res.status(403).json({ error: 'Not owner' });
    if (!['accept','decline'].includes(action)) return res.status(400).json({ error: 'Invalid action' });
    r.status = action === 'accept' ? 'accepted' : 'declined';
    await r.save();
    res.json(r);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
