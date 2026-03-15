import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-custom">
      <Container>
        <Row>
          <Col md={4} className="mb-4 mb-md-0">
            <h5>
              <i className="bi bi-mortarboard-fill me-2"></i>
              MGITER
            </h5>
            <p className="              Your Gateway tomb-0">
 Engineering Excellence. Access courses, branches, and study materials all in one place.
            </p>
          </Col>
          <Col md={4} className="mb-4 mb-md-0">
            <h5>Quick Links</h5>
            <ul className="list-unstyled mb-0">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Contact Us</h5>
            <ul className="list-unstyled mb-0">
              <li><i className="bi bi-envelope me-2"></i>info@mgiter.edu</li>
              <li><i className="bi bi-phone me-2"></i>+91 1234567890</li>
              <li><i className="bi bi-geo-alt me-2"></i>Gujarat, India</li>
            </ul>
            <div className="mt-3">
              <a href="#" className="me-3"><i className="bi bi-facebook fs-5"></i></a>
              <a href="#" className="me-3"><i className="bi bi-instagram fs-5"></i></a>
              <a href="#" className="me-3"><i className="bi bi-twitter-x fs-5"></i></a>
              <a href="#"><i className="bi bi-youtube fs-5"></i></a>
            </div>
          </Col>
        </Row>
        <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.2)' }} />
        <Row>
          <Col className="text-center">
            <p className="mb-0">© 2024 MGITER. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;

