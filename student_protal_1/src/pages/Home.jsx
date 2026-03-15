import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <Container>
          <h1>Welcome to MGITER</h1>
          <p className="lead mb-4">Your Gateway to Engineering Excellence</p>
          <p className="mb-4">Access courses, branches, and Darshan Material - all in one place</p>
          <div className="d-flex gap-3 justify-content-center">
            <Button 
              as={Link} 
              to="/register" 
              variant="light" 
              size="lg" 
              className="rounded-pill px-4"
            >
              Get Started
            </Button>
            <Button 
              as={Link} 
              to="/courses" 
              variant="outline-light" 
              size="lg" 
              className="rounded-pill px-4"
            >
              Explore Courses
            </Button>
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <Container>
          <h2 className="text-center mb-5 fw-bold">Why Choose MGITER?</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="custom-card h-100 text-center">
                <Card.Body className="p-4">
                  <div className="mb-3">
                    <i className="bi bi-book fs-1 text-primary"></i>
                  </div>
                  <Card.Title className="fw-bold">Quality Education</Card.Title>
                  <Card.Text>
                    Access comprehensive engineering courses designed by experts.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="custom-card h-100 text-center">
                <Card.Body className="p-4">
                  <div className="mb-3">
                    <i className="bi bi-collection fs-1 text-primary"></i>
                  </div>
                  <Card.Title className="fw-bold">Darshan Material</Card.Title>
                  <Card.Text>
                    Access our exclusive E-Books collection for exam preparation.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="custom-card h-100 text-center">
                <Card.Body className="p-4">
                  <div className="mb-3">
                    <i className="bi bi-laptop fs-1 text-primary"></i>
                  </div>
                  <Card.Title className="fw-bold">Online Learning</Card.Title>
                  <Card.Text>
                    Study anytime, anywhere with our online platform.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Courses Preview */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5 fw-bold">Our Courses</h2>
          <Row className="justify-content-center">
            <Col md={6} lg={4} className="mb-4">
              <Card className="custom-card course-card">
                <Card.Body>
                  <i className="bi bi-award course-icon"></i>
                  <h4 className="fw-bold">Diploma</h4>
                  <p className="text-muted">Engineering Diploma Programs (3 Years)</p>
                  <Button 
                    as={Link} 
                    to="/courses" 
                    variant="primary" 
                    className="btn-primary-custom"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={4} className="mb-4">
              <Card className="custom-card course-card">
                <Card.Body>
                  <i className="bi bi-mortarboard course-icon"></i>
                  <h4 className="fw-bold">Bachelor of Engineering</h4>
                  <p className="text-muted">BE/B.Tech Programs (4 Years)</p>
                  <Button 
                    as={Link} 
                    to="/courses" 
                    variant="primary" 
                    className="btn-primary-custom"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} lg={4} className="mb-4">
              <Card className="custom-card course-card">
                <Card.Body>
                  <i className="bi bi-book course-icon"></i>
                  <h4 className="fw-bold">Master of Engineering</h4>
                  <p className="text-muted">ME/M.Tech Programs (2 Years)</p>
                  <Button 
                    as={Link} 
                    to="/courses" 
                    variant="primary" 
                    className="btn-primary-custom"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="py-5">
        <Container>
          <Row className="text-center">
            <Col xs={6} md={3} className="mb-3 mb-md-0">
              <h2 className="fw-bold text-primary">67+</h2>
              <p className="text-muted mb-0">Branches</p>
            </Col>
            <Col xs={6} md={3} className="mb-3 mb-md-0">
              <h2 className="fw-bold text-primary">150+</h2>
              <p className="text-muted mb-0">E-Books</p>
            </Col>
            <Col xs={6} md={3}>
              <h2 className="fw-bold text-primary">5000+</h2>
              <p className="text-muted mb-0">Students</p>
            </Col>
            <Col xs={6} md={3}>
              <h2 className="fw-bold text-primary">50+</h2>
              <p className="text-muted mb-0">Faculties</p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-primary text-white text-center">
        <Container>
          <h2 className="fw-bold mb-3">Ready to Start Your Journey?</h2>
          <p className="mb-4">Join MGITER today and unlock your potential</p>
          <Button 
            as={Link} 
            to="/register" 
            variant="light" 
            size="lg" 
            className="rounded-pill px-4"
          >
            Register Now
          </Button>
        </Container>
      </section>
    </div>
  );
};

export default Home;

