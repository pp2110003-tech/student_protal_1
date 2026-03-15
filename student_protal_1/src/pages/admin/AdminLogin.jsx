import { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Default admin credentials
  const ADMIN_EMAIL = 'admin@mgiter.com';
  const ADMIN_PASSWORD = 'admin123';

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // Check credentials (demo mode - using localStorage or hardcoded)
      const storedAdmin = localStorage.getItem('admin_user');
      
      if (formData.email === ADMIN_EMAIL && formData.password === ADMIN_PASSWORD) {
        const adminUser = {
          id: 1,
          email: ADMIN_EMAIL,
          name: 'Admin',
          role: 'admin'
        };
        localStorage.setItem('admin_user', JSON.stringify(adminUser));
        navigate('/admin/dashboard');
      } else if (storedAdmin) {
        const admin = JSON.parse(storedAdmin);
        if (admin.email === formData.email) {
          navigate('/admin/dashboard');
        } else {
          setError('Invalid admin credentials. Please try again.');
        }
      } else {
        setError('Invalid admin email or password. Please try again.');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-bg"></div>
      <Container>
        <div className="admin-login-container">
          <Card className="admin-card">
            <Card.Header className="admin-card-header text-center">
              <h4 className="mb-0">
                <i className="bi bi-shield-lock me-2"></i>
                Admin Panel
              </h4>
              <p className="mb-0 mt-2 small">MGITER Administration</p>
            </Card.Header>
            <Card.Body className="p-4">
              {error && <Alert variant="danger">{error}</Alert>}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Admin Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter admin email"
                    value={formData.email}
                    onChange={handleChange}
                    className="admin-form-control"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    className="admin-form-control"
                    required
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button 
                    type="submit" 
                    className="admin-btn-primary"
                    disabled={loading}
                  >
                    {loading ? 'Authenticating...' : 'Login to Admin'}
                  </Button>
                </div>
              </Form>

              <hr className="my-4" />

              <p className="text-center mb-0">
                <small className="text-muted">
                  Default: admin@mgiter.com / admin123
                </small>
              </p>
              
              <p className="text-center mt-3">
                <a href="/login" className="text-primary">
                  ← Back to Student Login
                </a>
              </p>
            </Card.Body>
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default AdminLogin;

