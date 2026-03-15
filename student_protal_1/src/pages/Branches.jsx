import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert, Breadcrumb } from 'react-bootstrap';
import { useParams, Link, useNavigate } from 'react-router-dom';

const Branches = () => {
  const { courseId } = useParams();
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [courseName, setCourseName] = useState('');
  const navigate = useNavigate();

  // Default branches data for each course
  const defaultBranchesData = {
    1: { // Diploma
      name: 'Diploma in Engineering',
      branches: [
        { id: 1, name: 'Computer Engineering', code: 'CE', description: 'Computer Science and Engineering', ebooks: 21 },
        { id: 2, name: 'Mechanical Engineering', code: 'ME', description: 'Mechanical and Automation Engineering', ebooks: 13 },
        { id: 3, name: 'Electrical Engineering', code: 'EE', description: 'Electrical and Electronics Engineering', ebooks: 12 },
        { id: 4, name: 'Civil Engineering', code: 'CIVIL', description: 'Civil and Infrastructure Engineering', ebooks: 12 },
        { id: 5, name: 'Electronics & Communication Engineering', code: 'EC', description: 'Electronics and Communication Engineering', ebooks: 12 },
        { id: 6, name: 'Information Technology', code: 'IT', description: 'Information Technology Engineering', ebooks: 12 },
        { id: 7, name: 'Chemical Engineering', code: 'CHE', description: 'Chemical and Process Engineering', ebooks: 12 },
        { id: 8, name: 'Automobile Engineering', code: 'AE', description: 'Automobile and Vehicle Engineering', ebooks: 12 },
        { id: 9, name: 'Production Engineering', code: 'PE', description: 'Production and Manufacturing Engineering', ebooks: 12 },
        { id: 10, name: 'Instrumentation & Control Engineering', code: 'ICE', description: 'Instrumentation and Control Engineering', ebooks: 12 }
      ]
    },
    2: { // Diploma Lateral
      name: 'Diploma in Engineering (Lateral)',
      branches: [
        { id: 11, name: 'Computer Engineering', code: 'CE', description: 'Computer Science and Engineering', ebooks: 12 },
        { id: 12, name: 'Mechanical Engineering', code: 'ME', description: 'Mechanical Engineering', ebooks: 12 },
        { id: 13, name: 'Electrical Engineering', code: 'EE', description: 'Electrical and Electronics Engineering', ebooks: 12 },
        { id: 14, name: 'Civil Engineering', code: 'CIVIL', description: 'Civil Engineering', ebooks: 12 },
        { id: 15, name: 'Electronics & Communication Engineering', code: 'EC', description: 'Electronics and Communication Engineering', ebooks: 12 },
        { id: 16, name: 'Information Technology', code: 'IT', description: 'Information Technology Engineering', ebooks: 12 }
      ]
    },
    3: { // BE
      name: 'Bachelor of Engineering (BE)',
      branches: [
        { id: 17, name: 'Computer Science & Engineering', code: 'CSE', description: 'Computer Science and Engineering', ebooks: 24 },
        { id: 18, name: 'Mechanical Engineering', code: 'ME', description: 'Mechanical Engineering', ebooks: 24 },
        { id: 19, name: 'Civil Engineering', code: 'CIVIL', description: 'Civil Engineering', ebooks: 18 },
        { id: 20, name: 'Electrical Engineering', code: 'EE', description: 'Electrical Engineering', ebooks: 16 },
        { id: 21, name: 'Electronics & Communication Engineering', code: 'ECE', description: 'Electronics and Communication Engineering', ebooks: 18 },
        { id: 22, name: 'Information Technology', code: 'IT', description: 'Information Technology', ebooks: 18 },
        { id: 23, name: 'Chemical Engineering', code: 'CHE', description: 'Chemical Engineering', ebooks: 18 },
        { id: 24, name: 'Automobile Engineering', code: 'AE', description: 'Automobile Engineering', ebooks: 18 },
        { id: 25, name: 'Aerospace Engineering', code: 'ASE', description: 'Aerospace and Aviation Engineering', ebooks: 16 },
        { id: 26, name: 'Biomedical Engineering', code: 'BME', description: 'Biomedical and Healthcare Engineering', ebooks: 16 },
        { id: 27, name: 'Biotechnology', code: 'BT', description: 'Biotechnology Engineering', ebooks: 16 },
        { id: 28, name: 'Environmental Engineering', code: 'ENV', description: 'Environmental Engineering', ebooks: 16 },
        { id: 29, name: 'Food Technology', code: 'FT', description: 'Food Processing and Technology', ebooks: 16 },
        { id: 30, name: 'Marine Engineering', code: 'MRE', description: 'Marine and Ocean Engineering', ebooks: 16 },
        { id: 31, name: 'Mining Engineering', code: 'MINE', description: 'Mining and Geological Engineering', ebooks: 16 },
        { id: 32, name: 'Petroleum Engineering', code: 'PE', description: 'Petroleum and Oil & Gas Engineering', ebooks: 16 },
        { id: 33, name: 'Textile Engineering', code: 'TE', description: 'Textile and Fashion Engineering', ebooks: 16 }
      ]
    },
    4: { // B.Tech
      name: 'Bachelor of Technology (B.Tech)',
      branches: [
        { id: 34, name: 'Computer Science & Engineering', code: 'CSE', description: 'Computer Science and Engineering', ebooks: 18 },
        { id: 35, name: 'Mechanical Engineering', code: 'ME', description: 'Mechanical Engineering', ebooks: 18 },
        { id: 36, name: 'Civil Engineering', code: 'CIVIL', description: 'Civil Engineering', ebooks: 16 },
        { id: 37, name: 'Electrical Engineering', code: 'EE', description: 'Electrical Engineering', ebooks: 16 },
        { id: 38, name: 'Electronics & Communication Engineering', code: 'ECE', description: 'Electronics and Communication Engineering', ebooks: 16 },
        { id: 39, name: 'Information Technology', code: 'IT', description: 'Information Technology', ebooks: 16 },
        { id: 40, name: 'Chemical Engineering', code: 'CHE', description: 'Chemical Engineering', ebooks: 16 },
        { id: 41, name: 'Data Science', code: 'DS', description: 'Data Science and Analytics', ebooks: 20 },
        { id: 42, name: 'Artificial Intelligence & Machine Learning', code: 'AI-ML', description: 'AI and Machine Learning', ebooks: 20 },
        { id: 43, name: 'Cyber Security', code: 'CS', description: 'Cyber Security and Information Security', ebooks: 16 },
        { id: 44, name: 'Internet of Things', code: 'IoT', description: 'IoT and Smart Cities', ebooks: 16 },
        { id: 45, name: 'Robotics & Automation', code: 'RA', description: 'Robotics and Industrial Automation', ebooks: 18 }
      ]
    },
    5: { // ME
      name: 'Master of Engineering (ME)',
      branches: [
        { id: 46, name: 'Computer Science & Engineering', code: 'CSE', description: 'Computer Science and Engineering', ebooks: 12 },
        { id: 47, name: 'Mechanical Engineering', code: 'ME', description: 'Mechanical Engineering', ebooks: 12 },
        { id: 48, name: 'Civil Engineering', code: 'CIVIL', description: 'Civil Engineering', ebooks: 12 },
        { id: 49, name: 'Electrical Engineering', code: 'EE', description: 'Electrical Engineering', ebooks: 12 },
        { id: 50, name: 'Electronics & Communication Engineering', code: 'ECE', description: 'Electronics and Communication Engineering', ebooks: 12 },
        { id: 51, name: 'Structural Engineering', code: 'SE', description: 'Structural Engineering', ebooks: 12 },
        { id: 52, name: 'Thermal Engineering', code: 'TE', description: 'Thermal Engineering', ebooks: 12 },
        { id: 53, name: 'Power Systems', code: 'PS', description: 'Power Systems Engineering', ebooks: 12 },
        { id: 54, name: 'VLSI Design', code: 'VLSI', description: 'VLSI and Embedded Systems', ebooks: 12 },
        { id: 55, name: 'CAD/CAM', code: 'CADCAM', description: 'CAD/CAM Engineering', ebooks: 12 },
        { id: 56, name: 'Production Engineering', code: 'PE', description: 'Production Engineering', ebooks: 12 },
        { id: 57, name: 'Environmental Engineering', code: 'ENV', description: 'Environmental Engineering', ebooks: 12 }
      ]
    },
    6: { // M.Tech
      name: 'Master of Technology (M.Tech)',
      branches: [
        { id: 58, name: 'Computer Science & Engineering', code: 'CSE', description: 'Computer Science and Engineering', ebooks: 10 },
        { id: 59, name: 'Mechanical Engineering', code: 'ME', description: 'Mechanical Engineering', ebooks: 10 },
        { id: 60, name: 'Civil Engineering', code: 'CIVIL', description: 'Civil Engineering', ebooks: 10 },
        { id: 61, name: 'Electrical Engineering', code: 'EE', description: 'Electrical Engineering', ebooks: 10 },
        { id: 62, name: 'Electronics & Communication Engineering', code: 'ECE', description: 'Electronics and Communication Engineering', ebooks: 10 },
        { id: 63, name: 'Data Science', code: 'DS', description: 'Data Science and Analytics', ebooks: 10 },
        { id: 64, name: 'Artificial Intelligence', code: 'AI', description: 'Artificial Intelligence', ebooks: 10 },
        { id: 65, name: 'Cyber Security', code: 'CS', description: 'Cyber Security', ebooks: 10 },
        { id: 66, name: 'Cloud Computing', code: 'CC', description: 'Cloud Computing', ebooks: 10 },
        { id: 67, name: 'Internet of Things', code: 'IoT', description: 'Internet of Things', ebooks: 10 }
      ]
    }
  };

  useEffect(() => {
    fetchBranches();
  }, [courseId]);

  const fetchBranches = async () => {
    setLoading(true);
    // Use default data based on courseId
    const courseData = defaultBranchesData[courseId];
    if (courseData) {
      setBranches(courseData.branches);
      setCourseName(courseData.name);
    } else {
      // Fallback to API
      try {
        const response = await fetch(`http://localhost/student-protal/api/branches.php?course_id=${courseId}`);
        const data = await response.json();
        
        if (data.success) {
          setBranches(data.branches);
          if (data.course_name) {
            setCourseName(data.course_name);
          }
        }
      } catch (err) {
        setBranches(defaultBranchesData[1].branches);
        setCourseName('Diploma in Engineering');
      }
    }
    setLoading(false);
  };

  const handleBranchSelect = (branchId) => {
    navigate(`/ebooks/${branchId}`);
  };

  const getBranchIcon = (code) => {
    switch(code) {
      case 'CE':
      case 'CSE':
        return 'bi-laptop';
      case 'ME':
        return 'bi-gear';
      case 'EE':
      case 'Electrical':
        return 'bi-lightning-charge';
      case 'EC':
      case 'ECE':
        return 'bi-cpu';
      case 'IT':
        return 'bi-server';
      case 'CIVIL':
        return 'bi-building';
      case 'CHE':
        return 'bi-droplet';
      case 'AE':
      case 'Automobile':
        return 'bi-car-front';
      case 'ASE':
      case 'Aerospace':
        return 'bi-airplane';
      case 'BME':
      case 'Biomedical':
        return 'bi-heart-pulse';
      case 'BT':
      case 'Biotechnology':
        return 'bi-flower1';
      case 'ENV':
      case 'Environmental':
        return 'bi-tree';
      case 'DS':
      case 'Data Science':
        return 'bi-bar-chart';
      case 'AI-ML':
      case 'AI':
        return 'bi-robot';
      case 'CS':
      case 'Cyber Security':
        return 'bi-shield-check';
      case 'IoT':
        return 'bi-wifi';
      case 'RA':
      case 'Robotics':
        return 'bi-gear-wide-connected';
      case 'SE':
      case 'Structural':
        return 'bi-diagram-3';
      case 'TE':
      case 'Thermal':
        return 'bi-thermometer-half';
      case 'PS':
      case 'Power Systems':
        return 'bi-plug';
      case 'VLSI':
        return 'bi-cpu';
      case 'CADCAM':
        return 'bi-pencil';
      case 'PE':
      case 'Production':
        return 'bi-hammer';
      default:
        return 'bi-book';
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <Container className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading branches...</p>
        </Container>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Container>
        <Breadcrumb className="mb-4">
          <Breadcrumb.Item as={Link} to="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item as={Link} to="/courses">Courses</Breadcrumb.Item>
          <Breadcrumb.Item active>{courseName} Branches</Breadcrumb.Item>
        </Breadcrumb>

        <div className="text-center mb-5">
          <h1 className="fw-bold">{courseName}</h1>
          <p className="text-muted">Select a branch to access Darshan Material e-books</p>
        </div>

        {error && <Alert variant="warning">{error}</Alert>}

        <Row>
          {branches.map((branch) => (
            <Col key={branch.id} md={6} lg={4} className="mb-4">
              <Card className="custom-card h-100 branch-card">
                <Card.Body className="d-flex flex-column">
                  <div className="d-flex align-items-center mb-3">
                    <div className="branch-icon me-3">
                      <i className={`bi ${getBranchIcon(branch.code)}`}></i>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-0">{branch.name}</h5>
                      <small className="text-muted">{branch.code}</small>
                    </div>
                  </div>
                  <p className="text-muted flex-grow-1">{branch.description}</p>
                  
                  {/* E-books count badge */}
                  <div className="mb-3">
                    <span className="badge bg-success">
                      <i className="bi bi-book me-1"></i>
                      {branch.ebooks} Darshan Material E-books
                    </span>
                  </div>
                  
                  <Button
                    variant="primary"
                    className="btn-primary-custom mt-auto"
                    onClick={() => handleBranchSelect(branch.id)}
                  >
                    View E-Books <i className="bi bi-arrow-right ms-2"></i>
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

export default Branches;

