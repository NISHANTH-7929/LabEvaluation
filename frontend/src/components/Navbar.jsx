import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaGraduationCap, FaUserPlus, FaUsers } from 'react-icons/fa';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="glass-panel">
      <Link to="/" className="nav-brand">
        <FaGraduationCap size={28} />
        <span>EduManage</span>
      </Link>
      <div className="nav-links">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          <FaUsers style={{ marginRight: '6px' }} />
          Students
        </Link>
        <Link 
          to="/add" 
          className={`nav-link ${location.pathname === '/add' ? 'active' : ''}`}
        >
          <FaUserPlus style={{ marginRight: '6px' }} />
          Add Student
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
