import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUniversities();
  }, []);

  const fetchUniversities = async () => {
    try {
      const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await axios.get(`${API_URL}/api/universities`);
      setUniversities(response.data.data);
      setLoading(false);
    } catch (error) {
      console.log('Error:', error);
      setUniversities([
        {
          _id: '1',
          name: 'Manipal University',
          slug: 'manipal',
          established: 1953,
          rating: 'A++',
          students: 30000,
          placementRate: 95,
          description: 'Premier institution offering world-class education'
        },
        {
          _id: '2',
          name: 'Amity University',
          slug: 'amity',
          established: 2005,
          rating: 'A+',
          students: 50000,
          placementRate: 92,
          description: 'Leading research and innovation university'
        }
      ]);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading universities...</div>;
  }

  return (
    <div className="home">
      <div className="hero">
        <h1>University Admission Portal</h1>
        <p>Choose Your Dream University</p>
      </div>

      <div className="universities-grid">
        {universities.map((uni) => (
          <div key={uni._id} className="university-card">
            <img 
              src={uni.slug === 'manipal' 
                ? 'https://websiteupload.s3.ap-south-1.amazonaws.com/2024/05/manipal-uni.jpg' 
                : 'https://amity.edu/images/university.jpg'
              } 
              alt={uni.name}
              className="university-image"
            />
            <div className="university-content">
              <h2>{uni.name}</h2>
              <span className="badge">{uni.rating} Rating</span>
              <p style={{ margin: '1rem 0' }}>{uni.description}</p>
              <div style={{ marginBottom: '1rem', color: '#666' }}>
                <p>Established: {uni.established}</p>
                <p>Students: {uni.students.toLocaleString()}+</p>
                <p>Placement: {uni.placementRate}%</p>
              </div>
              <button onClick={() => navigate(`/university/${uni.slug}`)}>
                Explore {uni.name.split(' ')[0]}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
