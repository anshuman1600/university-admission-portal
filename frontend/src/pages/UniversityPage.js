import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ApplicationForm from '../components/ApplicationForm';
import FeeModal from '../components/FeeModal';

function UniversityPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [university, setUniversity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchUniversity();
  }, [slug]);

  const fetchUniversity = async () => {
    try {
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await axios.get(`${API_URL}/api/universities`);
      const uni = response.data.data.find(u => u.slug === slug);
      setUniversity(uni);
      setLoading(false);
    } catch (error) {
      console.log('Error:', error);
      setLoading(false);
    }
  };

  const getCourseImage = (courseName) => {
    if (courseName.includes('B.Tech') || courseName.includes('Computer') || courseName.includes('AI') || courseName.includes('Data Science')) {
      return 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400';
    } else if (courseName.includes('MBBS') || courseName.includes('Medical')) {
      return 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400';
    } else if (courseName.includes('MBA') || courseName.includes('Business')) {
      return 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400';
    } else if (courseName.includes('LLB') || courseName.includes('Law')) {
      return 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400';
    } else if (courseName.includes('Mechanical')) {
      return 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400';
    } else if (courseName.includes('Electronics')) {
      return 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400';
    } else {
      return 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400';
    }
  };

  if (loading) {
    return <div className="loading">Loading university details...</div>;
  }

  if (!university) {
    return <div className="loading">University not found!</div>;
  }

  return (
    <div className="university-page">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Home
      </button>

      <div className="university-header">
        <h1>{university.name}</h1>
        <p>{university.description}</p>
      </div>

      <h2>Quick Stats</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{university.established}</h3>
          <p>Established</p>
        </div>
        <div className="stat-card">
          <h3>{university.students.toLocaleString()}+</h3>
          <p>Students</p>
        </div>
        <div className="stat-card">
          <h3>{university.rating}</h3>
          <p>Rating</p>
        </div>
        <div className="stat-card">
          <h3>{university.placementRate}%</h3>
          <p>Placement Rate</p>
        </div>
      </div>

      <h2>Popular Courses</h2>
      <div className="courses-grid">
        {university.courses.map((course, index) => (
          <div key={index} className="course-card">
            <img 
              src={getCourseImage(course.name)} 
              alt={course.name}
              className="course-image"
            />
            <div className="course-content">
              <h3>{course.name}</h3>
              <p>Duration: {course.duration}</p>
              <p style={{ color: '#f59e0b', fontWeight: 'bold', fontSize: '1.1rem' }}>
                {course.feePerYear}/year
              </p>
            </div>
          </div>
        ))}
      </div>

      {university.stats && (
        <>
          <h2>Placement Highlights</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>{university.stats.highestPackage}</h3>
              <p>Highest Package</p>
            </div>
            <div className="stat-card">
              <h3>{university.stats.averagePackage}</h3>
              <p>Average Package</p>
            </div>
            <div className="stat-card">
              <h3>{university.stats.placementRate}</h3>
              <p>Placement Rate</p>
            </div>
            <div className="stat-card">
              <h3>{university.stats.recruiters}+</h3>
              <p>Companies</p>
            </div>
          </div>
        </>
      )}

      {university.facilities && university.facilities.length > 0 && (
        <>
          <h2>Campus Facilities</h2>
          <div className="facilities-grid">
            {university.facilities.map((facility, index) => (
              <div key={index} className="facility-card">
                <div className="facility-icon">
                  {facility.includes('Library') && '📚'}
                  {facility.includes('Lab') && '🔬'}
                  {facility.includes('Sports') && '⚽'}
                  {facility.includes('Hostel') && '🏠'}
                  {facility.includes('Cafeteria') && '🍽️'}
                  {facility.includes('Digital') && '💻'}
                  {facility.includes('Innovation') && '💡'}
                  {facility.includes('Fitness') && '💪'}
                  {!facility.includes('Library') && !facility.includes('Lab') && 
                   !facility.includes('Sports') && !facility.includes('Hostel') && 
                   !facility.includes('Cafeteria') && !facility.includes('Digital') &&
                   !facility.includes('Innovation') && !facility.includes('Fitness') && '✨'}
                </div>
                <p>{facility}</p>
              </div>
            ))}
          </div>
        </>
      )}

      <div style={{ textAlign: 'center', margin: '2rem 0' }}>
        <button 
          onClick={() => setShowModal(true)}
          style={{ 
            background: '#667eea', 
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            cursor: 'pointer',
            marginRight: '1rem'
          }}
        >
          Check Course-wise Fees
        </button>
      </div>

      <ApplicationForm universityName={university.name} />

      {showModal && (
        <FeeModal 
          fees={university.fees} 
          onClose={() => setShowModal(false)} 
          universityName={university.name}
        />
      )}
    </div>
  );
}

export default UniversityPage;
