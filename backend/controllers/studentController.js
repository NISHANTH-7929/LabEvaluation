import Student from '../models/Student.js';
import fs from 'fs';
import path from 'path';

// @desc    Get all students
// @route   GET /api/students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find({});
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single student
// @route   GET /api/students/:id
export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (student) {
      res.json(student);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a student
// @route   POST /api/students
export const createStudent = async (req, res) => {
  const { name, studentId, className, sports, rank } = req.body;

  try {
    const studentExists = await Student.findOne({ studentId });
    if (studentExists) {
      return res.status(400).json({ message: 'Student with this ID already exists' });
    }

    const photo = req.file ? `/uploads/${req.file.filename}` : '';

    const student = new Student({
      name,
      studentId,
      photo,
      className,
      sports,
      rank
    });

    const createdStudent = await student.save();
    res.status(201).json(createdStudent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a student
// @route   PUT /api/students/:id
export const updateStudent = async (req, res) => {
  const { name, studentId, className, sports, rank } = req.body;

  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      student.name = name || student.name;
      student.studentId = studentId || student.studentId;
      student.className = className || student.className;
      student.sports = sports || student.sports;
      student.rank = rank || student.rank;

      if (req.file) {
        // Optionially delete old photo
        if (student.photo) {
          const oldPhotoPath = path.join(process.cwd(), student.photo);
          if (fs.existsSync(oldPhotoPath)) {
            fs.unlinkSync(oldPhotoPath);
          }
        }
        student.photo = `/uploads/${req.file.filename}`;
      }

      const updatedStudent = await student.save();
      res.json(updatedStudent);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a student
// @route   DELETE /api/students/:id
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      if (student.photo) {
         const photoPath = path.join(process.cwd(), student.photo);
         if (fs.existsSync(photoPath)) {
           fs.unlinkSync(photoPath);
         }
      }
      await student.deleteOne();
      res.json({ message: 'Student removed' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
