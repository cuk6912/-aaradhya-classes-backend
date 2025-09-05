const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const Student = require('../models/Student');

// Get all courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find().populate('students');
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get one course
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('students');
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a course
router.post('/', async (req, res) => {
  const course = new Course({
    name: req.body.name,
    description: req.body.description,
    duration: req.body.duration,
    fees: req.body.fees,
    startDate: req.body.startDate,
    endDate: req.body.endDate,
  });
  try {
    const newCourse = await course.save();
    res.status(201).json(newCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a course
router.patch('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    if (req.body.name != null) course.name = req.body.name;
    if (req.body.description != null) course.description = req.body.description;
    if (req.body.duration != null) course.duration = req.body.duration;
    if (req.body.fees != null) course.fees = req.body.fees;
    if (req.body.startDate != null) course.startDate = req.body.startDate;
    if (req.body.endDate != null) course.endDate = req.body.endDate;

    const updatedCourse = await course.save();
    res.json(updatedCourse);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a course
router.delete('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    await Course.deleteOne({ _id: req.params.id });
    res.json({ message: 'Course deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Enroll a student in a course
router.post('/:courseId/enroll/:studentId', async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    const student = await Student.findById(req.params.studentId);

    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (!student) return res.status(404).json({ message: 'Student not found' });

    // Add student to course's students array if not already present
    if (!course.students.includes(student._id)) {
      course.students.push(student._id);
      await course.save();
    }

    // Add course to student's courses array if not already present
    if (!student.courses.includes(course._id)) {
      student.courses.push(course._id);
      await student.save();
    }

    res.json({ message: 'Student enrolled in course successfully', course, student });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
