import { Link } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';

const Header = () => {
  return (
    <Navbar expand="lg" className="navbar-custom" variant="dark" fixed="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <i className="bi bi-mortarboard-fill me-2"></i>
          MGITER
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/courses">Courses</Nav.Link>
            <Nav.Link as={Link} to="/ebooks">E-Books</Nav.Link>
            <Nav.Link as={Link} to="/login" className="ms-lg-2">
              <i className="bi bi-person-circle me-1"></i>
              Login
            </Nav.Link>
            <Nav.Link as={Link} to="/register" className="btn btn-light btn-sm ms-lg-2 text-dark">
              Register
            </Nav.Link>
            <Nav.Link as={Link} to="/admin/login" className="btn btn-warning btn-sm ms-lg-2 text-dark fw-bold">
              <i className="bi bi-speedometer2 me-1"></i>
              Admin
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;

