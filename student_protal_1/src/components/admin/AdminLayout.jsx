import { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Container, Nav, Navbar, Dropdown } from 'react-bootstrap';

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [adminUser, setAdminUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    // Check for admin user
    const storedAdmin = localStorage.getItem('admin_user');
    if (storedAdmin) {
      setAdminUser(JSON.parse(storedAdmin));
    } else {
      // Redirect to login if not authenticated
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('admin_user');
    navigate('/admin/login');
  };

  const menuItems = [
    { path: '/admin/dashboard', icon: 'bi-speedometer2', label: 'Dashboard' },
    { path: '/admin/courses', icon: 'bi-book', label: 'Manage Courses' },
    { path: '/admin/branches', icon: 'bi-diagram-3', label: 'Manage Branches' },
    { path: '/admin/ebooks', icon: 'bi-journal-bookmark', label: 'Manage E-Books' },
    { path: '/admin/users', icon: 'bi-people', label: 'Manage Users' },
  ];

  if (!adminUser) {
    return null;
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <Link to="/admin/dashboard" className="brand">
            <i className="bi bi-mortarboard-fill me-2"></i>
            {sidebarOpen && <span>MGITER Admin</span>}
          </Link>
          <button 
            className="sidebar-toggle d-lg-none"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <i className={`bi ${sidebarOpen ? 'bi-x' : 'bi-list'}`}></i>
          </button>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <i className={`bi ${item.icon}`}></i>
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="nav-item">
            <i className="bi bi-house"></i>
            {sidebarOpen && <span>Back to Site</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`admin-main ${sidebarOpen ? '' : 'sidebar-closed'}`}>
        {/* Top Navbar */}
        <Navbar className="admin-navbar" variant="dark" expand="lg">
          <Container fluid>
            <button 
              className="sidebar-toggle d-none d-lg-block"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <i className={`bi ${sidebarOpen ? 'bi-list' : 'bi-list'}`}></i>
            </button>
            
            <Navbar.Toggle aria-controls="admin-nav" />
            
            <Navbar.Collapse id="admin-nav">
              <Nav className="ms-auto">
                <Dropdown align="end">
                  <Dropdown.Toggle variant="outline-light" id="admin-dropdown">
                    <i className="bi bi-person-circle me-1"></i>
                    {adminUser?.name || 'Admin'}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item disabled>
                      <i className="bi bi-envelope me-2"></i>
                      {adminUser?.email}
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={handleLogout}>
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Page Content */}
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;

