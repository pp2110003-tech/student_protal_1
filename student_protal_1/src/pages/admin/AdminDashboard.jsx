import { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    courses: 0,
    branches: 0,
    ebooks: 0,
    users: 0
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load data from localStorage (simulating database)
    const courses = JSON.parse(localStorage.getItem('mgiter_courses') || '[]');
    const branches = JSON.parse(localStorage.getItem('mgiter_branches') || '[]');
    const ebooks = JSON.parse(localStorage.getItem('mgiter_ebooks') || '[]');
    const users = JSON.parse(localStorage.getItem('mgiter_users') || '[]');

    setStats({
      courses: courses.length || 5, // Default if no data
      branches: branches.length || 15,
      ebooks: ebooks.length || 25,
      users: users.length || 100
    });

    // Set recent users (last 5)
    setRecentUsers(users.slice(-5).reverse());
    setLoading(false);
  }, []);

  const statCards = [
    { title: 'Total Courses', value: stats.courses, icon: 'bi-book', color: 'primary', link: '/admin/courses' },
    { title: 'Total Branches', value: stats.branches, icon: 'bi-diagram-3', color: 'success', link: '/admin/branches' },
    { title: 'Total E-Books', value: stats.ebooks, icon: 'bi-journal-bookmark', color: 'warning', link: '/admin/ebooks' },
    { title: 'Total Users', value: stats.users, icon: 'bi-people', color: 'info', link: '/admin/users' },
  ];

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="page-header mb-4">
        <h2><i className="bi bi-speedometer2 me-2"></i>Admin Dashboard</h2>
        <p className="text-muted">Welcome to MGITER Admin Panel</p>
      </div>

      {/* Statistics Cards */}
      <Row className="mb-4">
        {statCards.map((stat, index) => (
          <Col key={index} xs={12} sm={6} lg={3} className="mb-3">
            <Card className="stat-card h-100">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="text-muted mb-1">{stat.title}</p>
                    <h2 className="mb-0">{stat.value}</h2>
                  </div>
                  <div className={`stat-icon bg-${stat.color}`}>
                    <i className={`bi ${stat.icon}`}></i>
                  </div>
                </div>
                <Link to={stat.link} className="stat-link mt-2 d-block">
                  View Details <i className="bi bi-arrow-right"></i>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Quick Actions */}
      <Row className="mb-4">
        <Col lg={6} className="mb-3">
          <Card className="h-100">
            <Card.Header>
              <i className="bi bi-lightning me-2"></i>Quick Actions
            </Card.Header>
            <Card.Body>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/admin/courses?action=add">
                  <Button variant="primary">
                    <i className="bi bi-plus-circle me-1"></i> Add Course
                  </Button>
                </Link>
                <Link to="/admin/branches?action=add">
                  <Button variant="success">
                    <i className="bi bi-plus-circle me-1"></i> Add Branch
                  </Button>
                </Link>
                <Link to="/admin/ebooks?action=add">
                  <Button variant="warning">
                    <i className="bi bi-plus-circle me-1"></i> Add E-Book
                  </Button>
                </Link>
                <Link to="/admin/users?action=add">
                  <Button variant="info">
                    <i className="bi bi-plus-circle me-1"></i> Add User
                  </Button>
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Col>

        
      </Row>

      {/* Recent Users Table */}
      <Row>
        <Col lg={12}>
          <Card>
            <Card.Header>
              <div className="d-flex justify-content-between align-items-center">
                <span><i className="bi bi-people me-2"></i>Recent Users</span>
                <Link to="/admin/users">
                  <Button variant="outline-primary" size="sm">
                    View All
                  </Button>
                </Link>
              </div>
            </Card.Header>
            <Card.Body className="p-0">
              {recentUsers.length > 0 ? (
                <Table responsive hover className="mb-0">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((user, index) => (
                      <tr key={index}>
                        <td>{user.id || index + 1}</td>
                        <td>{user.name || 'N/A'}</td>
                        <td>{user.email || 'N/A'}</td>
                        <td>
                          <span className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>
                            {user.role || 'student'}
                          </span>
                        </td>
                        <td>{user.date || new Date().toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center py-4 text-muted">
                  <i className="bi bi-inbox fs-1"></i>
                  <p className="mb-0">No users found</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default AdminDashboard;

