import { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (!formData.course) {
      setError('Please select a course!');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost/student-protal/api/register.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          course: formData.course,
          password: formData.password
        })
      });

      const data = await response.json();
      console.log('Registration response:', data);

      if (data.success) {
        setSuccess(true);
        // Redirect to login after 2 seconds
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setError(data.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      console.error('Registration error:', err);
      // If API fails, save to localStorage as demo mode
      const users = JSON.parse(localStorage.getItem('mgiter_users') || '[]');
      
      // Check if email already exists in localStorage
      const existingUser = users.find(u => u.email === formData.email);
      if (existingUser) {
        setError('Email already registered in demo mode!');
        setLoading(false);
        return;
      }
      
      // Save new user to localStorage
      users.push({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        course: formData.course,
        password: formData.password,
        createdAt: new Date().toISOString()
      });
      localStorage.setItem('mgiter_users', JSON.stringify(users));
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <Container>
        <div className="register-container">
          <Card className="custom-card">
            <Card.Header className="card-header-custom text-center">
              <h4 className="mb-0">
                <i className="bi bi-person-plus me-2"></i>
                Register to MGITER
              </h4>
            </Card.Header>
            <Card.Body className="p-4">
              {error && <Alert variant="danger">{error}</Alert>}
              
              {success && (
                <Alert variant="success">
                  <i className="bi bi-check-circle me-2"></i>
                  Registration successful! Redirecting to login page...
                </Alert>
              )}
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control-custom"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email Address</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control-custom"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Phone Number</Form.Label>
                  <Form.Control
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="form-control-custom"
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Select Course</Form.Label>
                  <Form.Select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    className="form-control-custom"
                    required
                  >
                    <option value="">-- Select Course --</option>
                    <option value="DIPLOMA">Diploma in Engineering (3 Years)</option>
                    <option value="DIPLOMA_LATERAL">Diploma in Engineering (Lateral Entry - 2 Years)</option>
                    <option value="BE">Bachelor of Engineering (BE - 4 Years)</option>
                    <option value="BTECH">Bachelor of Technology (B.Tech - 4 Years)</option>
                    <option value="ME">Master of Engineering (ME - 2 Years)</option>
                    <option value="MTECH">Master of Technology (M.Tech - 2 Years)</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control-custom"
                    required
                    minLength={6}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="form-control-custom"
                    required
                  />
                </Form.Group>

                <div className="d-grid">
                  <Button 
                    type="submit" 
                    className="btn-primary-custom"
                    disabled={loading}
                  >
                    {loading ? 'Registering...' : 'Register'}
                  </Button>
                </div>
              </Form>

              <hr className="my-4" />

              <p className="text-center mb-0">
                Already have an account?{' '}
                <Link to="/login" className="text-primary fw-bold">
                  Login here
                </Link>
              </p>
            </Card.Body>
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default Register;

