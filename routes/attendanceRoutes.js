const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');

// Get all attendance records
router.get('/', async (req, res) => {
  try {
    const attendance = await Attendance.find().populate('student').populate('course');
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get one attendance record
router.get('/:id', async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id).populate('student').populate('course');
    if (!attendance) return res.status(404).json({ message: 'Attendance record not found' });
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create an attendance record
router.post('/', async (req, res) => {
  const attendance = new Attendance({
    student: req.body.student,
    course: req.body.course,
    date: req.body.date,
    status: req.body.status,
    notes: req.body.notes,
  });
  try {
    const newAttendance = await attendance.save();
    res.status(201).json(newAttendance);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update an attendance record
router.patch('/:id', async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);
    if (!attendance) return res.status(404).json({ message: 'Attendance record not found' });

    if (req.body.student != null) attendance.student = req.body.student;
    if (req.body.course != null) attendance.course = req.body.course;
    if (req.body.date != null) attendance.date = req.body.date;
    if (req.body.status != null) attendance.status = req.body.status;
    if (req.body.notes != null) attendance.notes = req.body.notes;

    const updatedAttendance = await attendance.save();
    res.json(updatedAttendance);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete an attendance record
router.delete('/:id', async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id);
    if (!attendance) return res.status(404).json({ message: 'Attendance record not found' });

    await Attendance.deleteOne({ _id: req.params.id });
    res.json({ message: 'Attendance record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
