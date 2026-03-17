import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaUserGraduate } from 'react-icons/fa';

const Home = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/students');
      setStudents(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching students:', error);
      setLoading(false);
    }
  };

  const deleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`http://localhost:5000/api/students/${id}`);
        fetchStudents();
      } catch (error) {
        console.error('Error deleting student:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="loader-container">
        <span className="loader"></span>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <h1 className="page-title">Students Directory</h1>
      
      {students.length === 0 ? (
        <div className="glass-panel empty-state">
          <FaUserGraduate className="empty-icon" />
          <h2>No students found</h2>
          <p>Get started by adding a new student to the system.</p>
          <Link to="/add" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            Add Student
          </Link>
        </div>
      ) : (
        <div className="students-grid">
          {students.map((student) => (
            <div key={student._id} className="glass-panel student-card">
              {student.photo ? (
                <img 
                  src={`http://localhost:5000${student.photo}`} 
                  alt={student.name} 
                  className="student-photo"
                />
              ) : (
                <div className="student-photo-placeholder">
                  {student.name.charAt(0).toUpperCase()}
                </div>
              )}
              
              <h3 className="student-name">{student.name}</h3>
              <span className="student-id">ID: {student.studentId}</span>
              
              <div className="student-details">
                <div className="detail-row">
                  <span className="detail-label">Class</span>
                  <span className="detail-value">{student.className}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Rank</span>
                  <span className="detail-value text-primary">#{student.rank}</span>
                </div>
                {student.sports && (
                  <div className="detail-row">
                    <span className="detail-label">Sports</span>
                    <span className="detail-value">{student.sports}</span>
                  </div>
                )}
              </div>
              
              <div className="card-actions">
                <Link to={`/edit/${student._id}`} className="btn btn-primary">
                  <FaEdit /> Edit
                </Link>
                <button 
                  onClick={() => deleteStudent(student._id)} 
                  className="btn btn-danger"
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
