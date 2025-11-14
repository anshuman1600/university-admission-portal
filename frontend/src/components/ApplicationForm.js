import React, { useState } from 'react';
import axios from 'axios';

function ApplicationForm({ universityName }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    state: '',
    course: '',
    intake: '',
    consent: false
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  const states = [
    'Andhra Pradesh', 'Karnataka', 'Kerala', 'Tamil Nadu', 
    'Maharashtra', 'Delhi', 'Gujarat', 'Rajasthan', 
    'West Bengal', 'Uttar Pradesh'
  ];

  const courses = [
    'B.Tech - Computer Science', 'B.Tech - Mechanical', 
    'B.Tech - Electronics', 'MBBS', 'MBA', 'B.Arch', 
    'BBA', 'B.Sc', 'B.A. LLB'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    if (formData.phone.length !== 10) {
      setMessage({ text: 'Phone number must be 10 digits!', type: 'error' });
      setLoading(false);
      return;
    }

    try {
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await axios.post(`${API_URL}/api/applications`, {
        ...formData,
        university: universityName
      });

      if (response.data.success) {
        setMessage({ text: 'Application submitted successfully!', type: 'success' });
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          state: '',
          course: '',
          intake: '',
          consent: false
        });
      }
    } catch (error) {
      setMessage({ 
        text: (error.response?.data?.message || 'Something went wrong!'), 
        type: 'error' 
      });
    }

    setLoading(false);
    
    setTimeout(() => {
      setMessage({ text: '', type: '' });
    }, 5000);
  };

  return (
    <div className="application-form">
      <h2>Apply Now</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="your.email@example.com"
            />
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              pattern="[0-9]{10}"
              placeholder="10-digit mobile number"
            />
          </div>

          <div className="form-group">
            <label>State *</label>
            <select name="state" value={formData.state} onChange={handleChange} required>
              <option value="">Select State</option>
              {states.map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Course Interested *</label>
            <select name="course" value={formData.course} onChange={handleChange} required>
              <option value="">Select Course</option>
              {courses.map((course) => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Intake Year *</label>
            <select name="intake" value={formData.intake} onChange={handleChange} required>
              <option value="">Select Year</option>
              <option value="2025">2025</option>
              <option value="2026">2026</option>
              <option value="2027">2027</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <div className="checkbox-group">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={handleChange}
              required
            />
            <label style={{ marginBottom: 0 }}>
              I agree to receive information about courses, fees, and admission updates *
            </label>
          </div>
        </div>

        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Application'}
        </button>

        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}
      </form>
    </div>
  );
}

export default ApplicationForm;
