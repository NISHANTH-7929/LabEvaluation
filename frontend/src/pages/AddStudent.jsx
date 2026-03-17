import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const AddStudent = () => {
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    className: '',
    sports: '',
    rank: ''
  });
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  useEffect(() => {
    if (isEditMode) {
      const fetchStudent = async () => {
        try {
          const { data } = await axios.get(`http://localhost:5000/api/students/${id}`);
          setFormData({
            name: data.name,
            studentId: data.studentId,
            className: data.className,
            sports: data.sports || '',
            rank: data.rank
          });
        } catch (error) {
          setError('Error fetching student details');
        }
      };
      fetchStudent();
    }
  }, [id, isEditMode]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const submitData = new FormData();
    Object.keys(formData).forEach(key => {
      submitData.append(key, formData[key]);
    });
    
    if (photo) {
      submitData.append('photo', photo);
    }

    try {
      if (isEditMode) {
        await axios.put(`http://localhost:5000/api/students/${id}`, submitData);
      } else {
        await axios.post('http://localhost:5000/api/students', submitData);
      }
      navigate('/');
    } catch (error) {
      setError(error.response?.data?.message || 'Error processing request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in form-container glass-panel">
      <h1 className="page-title">{isEditMode ? 'Edit' : 'Add'} Student</h1>
      
      {error && (
        <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-control"
            placeholder="John Doe"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Student ID</label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
            required
            className="form-control"
            placeholder="e.g. STU12345"
            disabled={isEditMode}
            style={{ opacity: isEditMode ? 0.7 : 1, cursor: isEditMode ? 'not-allowed' : 'text' }}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Class</label>
          <input
            type="text"
            name="className"
            value={formData.className}
            onChange={handleChange}
            required
            className="form-control"
            placeholder="e.g. 10th Grade, Section A"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Rank</label>
          <input
            type="number"
            name="rank"
            value={formData.rank}
            onChange={handleChange}
            required
            min="1"
            className="form-control"
            placeholder="Overall rank (e.g. 1)"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Sports (Optional)</label>
          <input
            type="text"
            name="sports"
            value={formData.sports}
            onChange={handleChange}
            className="form-control"
            placeholder="e.g. Basketball, Swimming"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Photo {isEditMode ? '(Optional, leave empty to keep current)' : '(Optional)'}</label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="form-control"
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary" 
          style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
          disabled={loading}
        >
          {loading ? 'Processing...' : (isEditMode ? 'Update Student' : 'Add Student')}
        </button>
      </form>
    </div>
  );
};

export default AddStudent;
