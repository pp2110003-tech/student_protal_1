import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Courses = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Default courses data
  const defaultCourses = [
    {
      id: 1,
      name: 'Diploma in Engineering',
      code: 'DIPLOMA',
      description: '3-year engineering diploma program - Computer, Mechanical, Electrical, Civil, EC, IT, Chemical, Automobile, Production, Instrumentation',
      duration: '3 Years',
      branches: 10,
      ebooks: 120
    },
    {
      id: 2,
      name: 'Diploma in Engineering (Lateral Entry)',
      code: 'DIPLOMA_LATERAL',
      description: '2-year lateral entry diploma program for students with ITI/12th Science',
      duration: '2 Years',
      branches: 6,
      ebooks: 72
    },
    {
      id: 3,
      name: 'Bachelor of Engineering (BE)',
      code: 'BE',
      description: '4-year undergraduate engineering program - CSE, ME, Civil, EE, EC, IT, Chemical, Automobile, Aerospace, Biomedical, Biotechnology',
      duration: '4 Years',
      branches: 17,
      ebooks: 204
    },
    {
      id: 4,
      name: 'Bachelor of Technology (B.Tech)',
      code: 'BTECH',
      description: '4-year undergraduate technology program - CSE, ME, Civil, EE, EC, IT, Data Science, AI-ML, Cyber Security, IoT, Robotics',
      duration: '4 Years',
      branches: 12,
      ebooks: 144
    },
    {
      id: 5,
      name: 'Master of Engineering (ME)',
      code: 'ME',
      description: '2-year postgraduate engineering program - CSE, ME, Civil, EE, EC, Structural, Thermal, Power Systems, VLSI, CAD/CAM, Production',
      duration: '2 Years',
      branches: 12,
      ebooks: 60
    },
    {
      id: 6,
      name: 'Master of Technology (M.Tech)',
      code: 'MTECH',
      description: '2-year postgraduate technology program - CSE, ME, Civil, EE, EC, Data Science, AI, Cyber Security, Cloud Computing, IoT',
      duration: '2 Years',
      branches: 10,
      ebooks: 50
    }
  ];

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await fetch('http://localhost/student-protal/api/courses.php');
      const data = await response.json();
      
      if (data.success && data.courses.length > 0) {
        // Merge API data with additional info
        const coursesWithInfo = data.courses.map(course => {
          const defaultInfo = defaultCourses.find(c => c.code === course.code);
          return defaultInfo || course;
        });
        setCourses(coursesWithInfo);
      } else {
        setCourses(defaultCourses);
      }
    } catch (err) {
      // Use default courses if API fails
      setCourses(defaultCourses);
    } finally {
      setLoading(false);
    }
  };

  const handleCourseSelect = (courseId) => {
    navigate(`/branches/${courseId}`);
  };

  const getCourseIcon = (code) => {
    switch(code) {
      case 'DIPLOMA':
      case 'DIPLOMA_LATERAL':
        return 'bi-award-fill';
      case 'BE':
      case 'BTECH':
        return 'bi-mortarboard-fill';
      case 'ME':
      case 'MTECH':
        return 'bi-book-fill';
      default:
        return 'bi-mortarboard-fill';
    }
  };

  const getCourseColor = (code) => {
    switch(code) {
      case 'DIPLOMA':
      case 'DIPLOMA_LATERAL':
        return '#e74c3c';
      case 'BE':
      case 'BTECH':
        return '#3498db';
      case 'ME':
      case 'MTECH':
        return '#9b59b6';
      default:
        return '#3498db';
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <Container className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading courses...</p>
        </Container>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Container>
        <div className="text-center mb-5">
          <h1 className="fw-bold">All Engineering Courses</h1>
          <p className="text-muted">Select a course to explore branches and Darshan Material e-books</p>
        </div>

        {error && <Alert variant="warning">{error}</Alert>}

        <Row className="justify-content-center">
          {courses.map((course) => (
            <Col key={course.id} md={6} lg={4} className="mb-4">
              <Card className="custom-card h-100 course-card">
                <Card.Body className="d-flex flex-column">
                  <div className="mb-3">
                    <i 
                      className={`bi ${getCourseIcon(course.code)} course-icon`} 
                      style={{ color: getCourseColor(course.code) }}
                    ></i>
                  </div>
                  <h4 className="fw-bold">{course.name}</h4>
                  <p className="text-muted flex-grow-1">{course.description}</p>
                  
                  {/* Course Info Badges */}
                  <div className="d-flex justify-content-center gap-2 mb-3 flex-wrap">
                    <span className="badge bg-secondary">
                      <i className="bi bi-clock me-1"></i>
                      {course.duration || '3 Years'}
                    </span>
                    <span className="badge bg-info">
                      <i className="bi bi-diagram-3 me-1"></i>
                      {course.branches || '10'} Branches
                    </span>
                    <span className="badge bg-success">
                      <i className="bi bi-book me-1"></i>
                      {course.ebooks || '12'} E-books
                    </span>
                  </div>
                  
                  <Button
                    variant="primary"
                    className="btn-primary-custom mt-auto"
                    onClick={() => handleCourseSelect(course.id)}
                  >
                    View Branches & E-books <i className="bi bi-arrow-right ms-2"></i>
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Courses;

