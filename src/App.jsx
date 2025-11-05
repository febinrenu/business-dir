import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/businesses';

function App() {
  const [businesses, setBusinesses] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch all businesses
  const fetchBusinesses = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();
      setBusinesses(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch businesses. Make sure the server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Add new business
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.category || !formData.phone || !formData.address) {
      setError('All fields are required');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setFormData({ name: '', category: '', phone: '', address: '' });
        fetchBusinesses();
        setError('');
      } else {
        setError('Failed to add business');
      }
    } catch (err) {
      setError('Failed to add business. Make sure the server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Delete business
  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this business?')) {
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        fetchBusinesses();
        setError('');
      } else {
        setError('Failed to delete business');
      }
    } catch (err) {
      setError('Failed to delete business. Make sure the server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>📋 Local Business Directory</h1>
        <p>Simple business listing and services app</p>
      </header>

      {error && <div className="error">{error}</div>}

      <div className="container">
        {/* Add Business Form */}
        <div className="form-section">
          <h2>Add New Business</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Business Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="category"
              placeholder="Category (e.g., Restaurant, Shop, Service)"
              value={formData.category}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add Business'}
            </button>
          </form>
        </div>

        {/* Business List */}
        <div className="list-section">
          <h2>Business Listings ({businesses.length})</h2>
          {loading && <p>Loading...</p>}
          
          {businesses.length === 0 && !loading ? (
            <p className="no-data">No businesses yet. Add your first business above!</p>
          ) : (
            <div className="business-grid">
              {businesses.map((business) => (
                <div key={business._id} className="business-card">
                  <h3>{business.name}</h3>
                  <p className="category">🏷️ {business.category}</p>
                  <p className="phone">📞 {business.phone}</p>
                  <p className="address">📍 {business.address}</p>
                  <button 
                    className="delete-btn" 
                    onClick={() => handleDelete(business._id)}
                    disabled={loading}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
