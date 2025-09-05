const express = require('express');
const router = express.Router();
const Fee = require('../models/Fee');

// Get all fees
router.get('/', async (req, res) => {
  try {
    const fees = await Fee.find().populate('student').populate('course');
    res.json(fees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get one fee record
router.get('/:id', async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.id).populate('student').populate('course');
    if (!fee) return res.status(404).json({ message: 'Fee record not found' });
    res.json(fee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a fee record
router.post('/', async (req, res) => {
  const fee = new Fee({
    student: req.body.student,
    course: req.body.course,
    amountDue: req.body.amountDue,
    amountPaid: req.body.amountPaid || 0,
    dueDate: req.body.dueDate,
    paymentDate: req.body.paymentDate,
    status: req.body.status,
    notes: req.body.notes,
  });
  try {
    const newFee = await fee.save();
    res.status(201).json(newFee);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a fee record
router.patch('/:id', async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.id);
    if (!fee) return res.status(404).json({ message: 'Fee record not found' });

    if (req.body.student != null) fee.student = req.body.student;
    if (req.body.course != null) fee.course = req.body.course;
    if (req.body.amountDue != null) fee.amountDue = req.body.amountDue;
    if (req.body.amountPaid != null) fee.amountPaid = req.body.amountPaid;
    if (req.body.dueDate != null) fee.dueDate = req.body.dueDate;
    if (req.body.paymentDate != null) fee.paymentDate = req.body.paymentDate;
    if (req.body.status != null) fee.status = req.body.status;
    if (req.body.notes != null) fee.notes = req.body.notes;

    const updatedFee = await fee.save();
    res.json(updatedFee);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a fee record
router.delete('/:id', async (req, res) => {
  try {
    const fee = await Fee.findById(req.params.id);
    if (!fee) return res.status(404).json({ message: 'Fee record not found' });

    await Fee.deleteOne({ _id: req.params.id });
    res.json({ message: 'Fee record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
