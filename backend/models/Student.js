import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  studentId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  photo: {
    type: String, // Store file path or URL
    default: ''
  },
  className: {
    type: String,
    required: true,
    trim: true
  },
  sports: {
    type: String,
    trim: true,
    default: ''
  },
  rank: {
    type: Number,
    required: true,
    min: 1
  }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);
export default Student;
