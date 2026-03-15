import { useState, useEffect } from 'react';
import { Card, Table, Button, Modal, Form, Alert } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';

const ManageUsers = () => {
  const [searchParams] = useSearchParams();
  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '',
    role: 'student' 
  });
  const [alert, setAlert] = useState(null);

  // Default users
  const defaultUsers = [
    { id: 1, name: 'Ahir Heeral', email: 'h@example.com', role: 'student', date: '2026-03-12' },
    { id: 2, name: 'Patil Krupa', email: 'k@example.com', role: 'student', date: '2026-03-12' },
    { id: 3, name: 'Admin User', email: 'admin@mgiter.com', role: 'admin', date: '2026-03-12' },
  ];

  useEffect(() => {
    // Load users from localStorage or use defaults
    const storedUsers = localStorage.getItem('mgiter_users');
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      setUsers(defaultUsers);
      localStorage.setItem('mgiter_users', JSON.stringify(defaultUsers));
    }

    // Check if we need to open modal for adding
    if (searchParams.get('action') === 'add') {
      handleOpenModal();
    }
  }, [searchParams]);

  const handleOpenModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ 
        name: user.name, 
        email: user.email, 
        password: '',
        role: user.role 
      });
    } else {
      setEditingUser(null);
      setFormData({ name: '', email: '', password: '', role: 'student' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setFormData({ name: '', email: '', password: '', role: 'student' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingUser) {
      // Update existing user
      const updatedUsers = users.map(u => {
        if (u.id === editingUser.id) {
          return { 
            ...u, 
            name: formData.name, 
            email: formData.email, 
            role: formData.role,
            ...(formData.password ? { password: formData.password } : {})
          };
        }
        return u;
      });
      setUsers(updatedUsers);
      localStorage.setItem('mgiter_users', JSON.stringify(updatedUsers));
      setAlert({ type: 'success', message: 'User updated successfully!' });
    } else {
      // Add new user
      const newUser = { 
        ...formData, 
        id: Date.now(),
        date: new Date().toISOString().split('T')[0]
      };
      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      localStorage.setItem('mgiter_users', JSON.stringify(updatedUsers));
      setAlert({ type: 'success', message: 'User added successfully!' });
    }
    
    handleCloseModal();
    setTimeout(() => setAlert(null), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updatedUsers = users.filter(u => u.id !== id);
      setUsers(updatedUsers);
      localStorage.setItem('mgiter_users', JSON.stringify(updatedUsers));
      setAlert({ type: 'success', message: 'User deleted successfully!' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  const toggleRole = (user) => {
    const newRole = user.role === 'admin' ? 'student' : 'admin';
    const updatedUsers = users.map(u => 
      u.id === user.id ? { ...u, role: newRole } : u
    );
    setUsers(updatedUsers);
    localStorage.setItem('mgiter_users', JSON.stringify(updatedUsers));
    setAlert({ type: 'info', message: `User role changed to ${newRole}!` });
    setTimeout(() => setAlert(null), 3000);
  };

  return (
    <div className="manage-users">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2><i className="bi bi-people me-2"></i>Manage Users</h2>
          <p className="text-muted mb-0">Add, edit, or remove users</p>
        </div>
        <Button variant="info" onClick={() => handleOpenModal()}>
          <i className="bi bi-plus-circle me-1"></i> Add User
        </Button>
      </div>

      {alert && (
        <Alert variant={alert.type} className="alert-animated">
          {alert.message}
        </Alert>
      )}

      <Card>
        <Card.Body className="p-0">
          <Table responsive hover className="mb-0">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td><strong>{user.name}</strong></td>
                  <td>{user.email}</td>
                  <td>
                    <span 
                      className={`badge ${user.role === 'admin' ? 'bg-danger' : 'bg-primary'} role-badge`}
                      onClick={() => toggleRole(user)}
                      style={{ cursor: 'pointer' }}
                      title="Click to toggle role"
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>{user.date || 'N/A'}</td>
                  <td>
                    <Button 
                      variant="outline-primary" 
                      size="sm" 
                      className="me-2"
                      onClick={() => handleOpenModal(user)}
                    >
                      <i className="bi bi-pencil"></i>
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={() => handleDelete(user.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingUser ? 'Edit User' : 'Add New User'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder={editingUser ? "Leave blank to keep current" : "Enter password"}
                value={formData.password}
                onChange={handleChange}
                required={!editingUser}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Role</Form.Label>
              <Form.Select
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="admin">Admin</option>
                <option value="admin">Staff</option>
                <option value="student">Student</option>
                
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="info" type="submit">
              {editingUser ? 'Update' : 'Add'} User
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageUsers;

