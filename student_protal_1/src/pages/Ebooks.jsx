import { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert, Breadcrumb, Accordion } from 'react-bootstrap';
import { useParams, Link } from 'react-router-dom';

const Ebooks = () => {
  const { branchId } = useParams();
  const [ebooks, setEbooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [branchName, setBranchName] = useState('');

  // Default e-books data for each branch (Darshan Material)
  const defaultEbooksData = {
    // Diploma Branches
    1: { // Computer Engineering - Diploma
      name: 'Computer Engineering',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'Basic Electrical Engineering', 'Engineering Chemistry', 'Computer Fundamentals'] },
        { semester: 'Semester 2', subjects: ['Engineering Mathematics II', 'Engineering Mechanics', 'Environmental Studies', 'C Programming'] },
        { semester: 'Semester 3', subjects: ['Data Structures', 'Digital Electronics', 'Object Oriented Programming', 'Discrete Mathematics'] },
        { semester: 'Semester 4', subjects: ['Database Management System', 'Operating System', 'Computer Architecture'] },
        { semester: 'Semester 5', subjects: ['Software Engineering', 'Computer Networks', 'Web Technology'] },
        { semester: 'Semester 6', subjects: ['Microprocessors', 'Cloud Computing', 'Mobile Computing'] }
      ]
    },
    2: { // Mechanical Engineering - Diploma
      name: 'Mechanical Engineering',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'Engineering Chemistry', 'Engineering Mechanics'] },
        { semester: 'Semester 2', subjects: ['Thermodynamics', 'Fluid Mechanics', 'Machine Drawing'] },
        { semester: 'Semester 3', subjects: ['Theory of Machines', 'Strength of Materials', 'Industrial Technology'] },
        { semester: 'Semester 4', subjects: ['Heat and Mass Transfer', 'Machine Design', 'CAD/CAM'] },
        { semester: 'Semester 5', subjects: ['Automobile Engineering', 'Industrial Engineering', 'Refrigeration and AC'] },
        { semester: 'Semester 6', subjects: ['Power Plant Engineering', 'Mechanical Vibrations', 'Production Technology'] }
      ]
    },
    3: { // Electrical Engineering - Diploma
      name: 'Electrical Engineering',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'Basic Electrical Engineering'] },
        { semester: 'Semester 2', subjects: ['Electrical Circuit Theory', 'Electromagnetic Theory', 'Electronic Devices'] },
        { semester: 'Semester 3', subjects: ['Electrical Machines I', 'Measurements and Instrumentation'] },
        { semester: 'Semester 4', subjects: ['Power Systems I', 'Electrical Machines II'] },
        { semester: 'Semester 5', subjects: ['Power Electronics', 'Control Systems'] },
        { semester: 'Semester 6', subjects: ['Power Systems II', 'Switchgear and Protection'] }
      ]
    },
    4: { // Civil Engineering - Diploma
      name: 'Civil Engineering',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'Engineering Chemistry'] },
        { semester: 'Semester 2', subjects: ['Building Construction', 'Engineering Mechanics', 'Surveying I'] },
        { semester: 'Semester 3', subjects: ['Strength of Materials', 'Surveying II'] },
        { semester: 'Semester 4', subjects: ['Structural Analysis', 'Concrete Technology'] },
        { semester: 'Semester 5', subjects: ['Steel Structures', 'Environmental Engineering'] },
        { semester: 'Semester 6', subjects: ['Water Resources Engineering', 'Foundation Engineering'] }
      ]
    },
    5: { // EC Engineering - Diploma
      name: 'Electronics & Communication Engineering',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'Basic Electrical Engineering'] },
        { semester: 'Semester 2', subjects: ['Electronic Devices and Circuits', 'Network Theory'] },
        { semester: 'Semester 3', subjects: ['Digital Electronics', 'Microprocessors'] },
        { semester: 'Semester 4', subjects: ['Communication Systems', 'Signals and Systems'] },
        { semester: 'Semester 5', subjects: ['VLSI Design', 'Microwave Engineering'] },
        { semester: 'Semester 6', subjects: ['Wireless Communication', 'Embedded Systems'] }
      ]
    },
    6: { // IT Engineering - Diploma
      name: 'Information Technology',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'C Programming'] },
        { semester: 'Semester 2', subjects: ['Data Structures', 'Object Oriented Programming'] },
        { semester: 'Semester 3', subjects: ['Database Management System', 'Operating System'] },
        { semester: 'Semester 4', subjects: ['Software Engineering', 'Computer Networks'] },
        { semester: 'Semester 5', subjects: ['Web Technology', 'Artificial Intelligence'] },
        { semester: 'Semester 6', subjects: ['Cloud Computing', 'Mobile Computing'] }
      ]
    },
    // BE Branches
    17: { // CSE - BE
      name: 'Computer Science & Engineering (BE)',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'Basic Electrical Engineering', 'Engineering Chemistry', 'C Programming'] },
        { semester: 'Semester 2', subjects: ['Engineering Mathematics II', 'Data Structures', 'Object Oriented Programming', 'Discrete Mathematics'] },
        { semester: 'Semester 3', subjects: ['Database Management System', 'Operating System', 'Computer Architecture', 'Software Engineering'] },
        { semester: 'Semester 4', subjects: ['Computer Networks', 'Algorithm Design', 'Theory of Computation'] },
        { semester: 'Semester 5', subjects: ['Web Technology', 'Artificial Intelligence', 'Machine Learning', 'Cryptography'] },
        { semester: 'Semester 6', subjects: ['Cyber Security', 'Cloud Computing', 'Big Data Analytics', 'Compiler Design'] },
        { semester: 'Semester 7', subjects: ['Internet of Things', 'Cloud Infrastructure', 'Distributed Systems'] },
        { semester: 'Semester 8', subjects: ['Project Management', 'Cyber Laws', 'Capstone Project'] }
      ]
    },
    18: { // ME - BE
      name: 'Mechanical Engineering (BE)',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'Engineering Chemistry', 'Engineering Graphics'] },
        { semester: 'Semester 2', subjects: ['Engineering Mathematics II', 'Engineering Mechanics', 'Thermodynamics', 'Material Science'] },
        { semester: 'Semester 3', subjects: ['Fluid Mechanics', 'Machine Drawing', 'Kinematics of Machines'] },
        { semester: 'Semester 4', subjects: ['Strength of Materials', 'Theory of Machines', 'Heat Transfer'] },
        { semester: 'Semester 5', subjects: ['Machine Design', 'CAD/CAM', 'Industrial Engineering'] },
        { semester: 'Semester 6', subjects: ['Refrigeration and Air Conditioning', 'Automobile Engineering', 'Power Plant Engineering'] },
        { semester: 'Semester 7', subjects: ['Finite Element Analysis', 'Robotics and Automation', 'Industrial Management'] },
        { semester: 'Semester 8', subjects: ['Mechanical Vibrations', 'Power Plant Engineering', 'Project Work'] }
      ]
    },
    21: { // EC - BE
      name: 'Electronics & Communication Engineering (BE)',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'Basic Electrical Engineering'] },
        { semester: 'Semester 2', subjects: ['Electronic Devices and Circuits', 'Network Theory', 'Electromagnetic Fields'] },
        { semester: 'Semester 3', subjects: ['Digital Electronics', 'Signals and Systems', 'Electronic Circuits'] },
        { semester: 'Semester 4', subjects: ['Communication Systems', 'Microprocessors and Microcontrollers'] },
        { semester: 'Semester 5', subjects: ['Analog Communication', 'Digital Signal Processing', 'VLSI Design'] },
        { semester: 'Semester 6', subjects: ['Microwave Engineering', 'Wireless Communication', 'Embedded Systems'] },
        { semester: 'Semester 7', subjects: ['Antenna and Wave Propagation', 'Optical Communication', 'Image Processing'] },
        { semester: 'Semester 8', subjects: ['Satellite Communication', 'IoT and Embedded Systems', 'Project Work'] }
      ]
    },
    34: { // CSE - B.Tech
      name: 'Computer Science & Engineering (B.Tech)',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Programming for Problem Solving', 'Engineering Physics', 'Data Structures'] },
        { semester: 'Semester 2', subjects: ['Object Oriented Programming', 'Database Management System', 'Operating System'] },
        { semester: 'Semester 3', subjects: ['Software Engineering', 'Computer Networks', 'Computer Architecture'] },
        { semester: 'Semester 4', subjects: ['Algorithm Design', 'Web Technology', 'Theory of Computation'] },
        { semester: 'Semester 5', subjects: ['Artificial Intelligence', 'Cloud Computing', 'Cyber Security'] },
        { semester: 'Semester 6', subjects: ['Machine Learning', 'Big Data', 'Mobile Computing'] },
        { semester: 'Semester 7', subjects: ['Internet of Things', 'DevOps', 'Blockchain Technology'] },
        { semester: 'Semester 8', subjects: ['Project Work', 'Cyber Laws', 'Capstone Project'] }
      ]
    },
    41: { // Data Science - B.Tech
      name: 'Data Science',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Programming for Problem Solving', 'Data Science Fundamentals'] },
        { semester: 'Semester 2', subjects: ['Statistics and Probability', 'Database Management System', 'Python for Data Science'] },
        { semester: 'Semester 3', subjects: ['Data Structures', 'Machine Learning I', 'Data Visualization'] },
        { semester: 'Semester 4', subjects: ['Machine Learning II', 'Big Data Technologies', 'Exploratory Data Analysis'] },
        { semester: 'Semester 5', subjects: ['Deep Learning', 'Natural Language Processing', 'Computer Vision'] },
        { semester: 'Semester 6', subjects: ['Cloud Computing for Data Science', 'AI and ML Projects', 'Data Engineering'] },
        { semester: 'Semester 7', subjects: ['Reinforcement Learning', 'MLOps', 'Research Methodology'] },
        { semester: 'Semester 8', subjects: ['Capstone Project', 'Industry 4.0', 'Thesis'] }
      ]
    },
    42: { // AI-ML - B.Tech
      name: 'Artificial Intelligence & Machine Learning',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Python Programming', 'AI Fundamentals'] },
        { semester: 'Semester 2', subjects: ['Data Structures', 'Discrete Mathematics', 'Statistics for AI'] },
        { semester: 'Semester 3', subjects: ['Machine Learning Fundamentals', 'Neural Networks', 'Python for AI'] },
        { semester: 'Semester 4', subjects: ['Deep Learning', 'Natural Language Processing', 'Computer Vision'] },
        { semester: 'Semester 5', subjects: ['Reinforcement Learning', 'AI Ethics and Governance', 'Robotics Process Automation'] },
        { semester: 'Semester 6', subjects: ['Cloud AI Services', 'AI Project Management', 'Edge AI'] },
        { semester: 'Semester 7', subjects: ['Advanced AI Research', 'Federated Learning', 'Quantum Computing'] },
        { semester: 'Semester 8', subjects: ['Capstone Project', 'AI Entrepreneurship', 'Thesis'] }
      ]
    },
    43: { // Cyber Security - B.Tech
      name: 'Cyber Security',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Programming for Problem Solving', 'Cyber Security Fundamentals'] },
        { semester: 'Semester 2', subjects: ['Operating System', 'Database Management System', 'Cryptography'] },
        { semester: 'Semester 3', subjects: ['Computer Networks', 'Network Security', 'Ethical Hacking'] },
        { semester: 'Semester 4', subjects: ['Cyber Security Fundamentals', 'Malware Analysis', 'Digital Forensics'] },
        { semester: 'Semester 5', subjects: ['Cloud Security', 'Web Application Security', 'Incident Response'] },
        { semester: 'Semester 6', subjects: ['Penetration Testing', 'Security Auditing', 'Cyber Law'] },
        { semester: 'Semester 7', subjects: ['Mobile Security', 'IoT Security', 'Blockchain Security'] },
        { semester: 'Semester 8', subjects: ['Capstone Project', 'Security Operations', 'Thesis'] }
      ]
    },
    // Default fallback for other branches
    default: {
      name: 'Engineering Branch',
      ebooks: [
        { semester: 'Semester 1', subjects: ['Engineering Mathematics I', 'Engineering Physics', 'Basic Engineering'] },
        { semester: 'Semester 2', subjects: ['Engineering Mathematics II', 'Engineering Chemistry', 'Engineering Mechanics'] },
        { semester: 'Semester 3', subjects: ['Core Subject 1', 'Core Subject 2', 'Core Subject 3'] },
        { semester: 'Semester 4', subjects: ['Core Subject 4', 'Core Subject 5', 'Core Subject 6'] },
        { semester: 'Semester 5', subjects: ['Advanced Subject 1', 'Advanced Subject 2', 'Elective 1'] },
        { semester: 'Semester 6', subjects: ['Advanced Subject 3', 'Advanced Subject 4', 'Elective 2'] },
        { semester: 'Semester 7', subjects: ['Project Work', 'Seminar', 'Internship'] },
        { semester: 'Semester 8', subjects: ['Capstone Project', 'Thesis', 'Industry Training'] }
      ]
    }
  };

  useEffect(() => {
    fetchEbooks();
  }, [branchId]);

  const fetchEbooks = async () => {
    setLoading(true);
    
    // Use default data based on branchId
    const branchData = defaultEbooksData[branchId] || defaultEbooksData['default'];
    if (branchData) {
      setEbooks(branchData.ebooks);
      setBranchName(branchData.name);
    } else {
      // Fallback to API
      try {
        const response = await fetch(`http://localhost/student-protal/api/ebooks.php?branch_id=${branchId}`);
        const data = await response.json();
        
        if (data.success) {
          // Group by semester
          const groupedEbooks = [];
          const semesterMap = {};
          
          data.ebooks.forEach(ebook => {
            if (!semesterMap[ebook.semester]) {
              semesterMap[ebook.semester] = { semester: ebook.semester, subjects: [] };
              groupedEbooks.push(semesterMap[ebook.semester]);
            }
            semesterMap[ebook.semester].subjects.push(ebook.title);
          });
          
          setEbooks(groupedEbooks);
          if (data.branch_name) {
            setBranchName(data.branch_name);
          }
        }
      } catch (err) {
        setEbooks(defaultEbooksData['default'].ebooks);
        setBranchName('Engineering Branch');
      }
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="page-container">
        <Container className="text-center py-5">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading e-books...</p>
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
          <Breadcrumb.Item as={Link} to="/branches/1">Branches</Breadcrumb.Item>
          <Breadcrumb.Item active>{branchName} E-books</Breadcrumb.Item>
        </Breadcrumb>

        <div className="text-center mb-5">
          <h1 className="fw-bold">{branchName}</h1>
          <p className="text-muted">Darshan Material E-Books - Complete Study Materials</p>
        </div>

        {error && <Alert variant="warning">{error}</Alert>}

        {/* E-books by Semester */}
        <Row className="justify-content-center">
          <Col lg={10}>
            <Card className="custom-card mb-4">
              <Card.Header className="card-header-custom">
                <i className="bi bi-book me-2"></i>
                Darshan Material - All Semester E-books
              </Card.Header>
              <Card.Body>
                <Accordion defaultActiveKey="0">
                  {ebooks.map((semesterData, index) => (
                    <Accordion.Item key={index} eventKey={index.toString()}>
                      <Accordion.Header>
                        <span className="fw-bold">{semesterData.semester}</span>
                        <span className="badge bg-light text-dark ms-2">{semesterData.subjects.length} Books</span>
                      </Accordion.Header>
                      <Accordion.Body>
                        <Row>
                          {semesterData.subjects.map((subject, subIndex) => (
                            <Col key={subIndex} md={6} lg={4} className="mb-3">
                              <Card className="h-100 border-0 bg-light">
                                <Card.Body className="d-flex align-items-center p-3">
                                  <i className="bi bi-file-earmark-text fs-4 text-primary me-3"></i>
                                  <div>
                                    <h6 className="mb-0">{subject}</h6>
                                    <small className="text-muted">Darshan Material</small>
                                  </div>
                                  <Button 
                                    variant="outline-primary" 
                                    size="sm" 
                                    className="ms-auto"
                                    onClick={() => alert(`Downloading: ${subject} - Darshan Material`)}
                                  >
                                    <i className="bi bi-download"></i>
                                  </Button>
                                </Card.Body>
                              </Card>
                            </Col>
                          ))}
                        </Row>
                      </Accordion.Body>
                    </Accordion.Item>
                  ))}
                </Accordion>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Download All Button */}
        <Row className="justify-content-center">
          <Col lg={6} className="text-center">
            <Button 
              variant="success" 
              size="lg" 
              className="rounded-pill px-4"
              onClick={() => alert('Downloading All Darshan Material E-books...')}
            >
              <i className="bi bi-download me-2"></i>
              Download All E-books
            </Button>
            <p className="text-muted mt-2">
              <small>All E-books are provided by Darshan Material</small>
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Ebooks;

