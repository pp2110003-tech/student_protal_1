import { useState, useEffect } from 'react';
import { Card, Table, Button, Modal, Form, Alert } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';

const ManageBranches = () => {
  const [searchParams] = useSearchParams();
  const [branches, setBranches] = useState([]);
  const [courses, setCourses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [formData, setFormData] = useState({ name: '', courseId: '', description: '' });
  const [alert, setAlert] = useState(null);

  // Default branches
  const defaultBranches = [
    { id: 1, name: 'Computer Science Engineering', courseId: 1, description: 'CS Engineering' },
    { id: 2, name: 'Civil Engineering', courseId: 1, description: 'CE Engineering' },
    { id: 3, name: 'Electrical', courseId: 1, description: 'EC Engineering' },
    { id: 4, name: 'Mechanical Engineering', courseId: 1, description: 'ME Engineering' },
    
  ];

  const defaultCourses = [
    { id: 1, name: 'B.E' },
    { id: 2, name: 'M.E' },
    { id: 3, name: 'D.E' },
   
  ];

  useEffect(() => {
    // Load branches from localStorage or use defaults
    const storedBranches = localStorage.getItem('mgiter_branches');
    if (storedBranches) {
      setBranches(JSON.parse(storedBranches));
    } else {
      setBranches(defaultBranches);
      localStorage.setItem('mgiter_branches', JSON.stringify(defaultBranches));
    }

    // Load courses
    const storedCourses = localStorage.getItem('mgiter_courses');
    if (storedCourses) {
      setCourses(JSON.parse(storedCourses));
    } else {
      setCourses(defaultCourses);
    }

    // Check if we need to open modal for adding
    if (searchParams.get('action') === 'add') {
      handleOpenModal();
    }
  }, [searchParams]);

  const handleOpenModal = (branch = null) => {
    if (branch) {
      setEditingBranch(branch);
      setFormData({ name: branch.name, courseId: branch.courseId, description: branch.description });
    } else {
      setEditingBranch(null);
      setFormData({ name: '', courseId: courses[0]?.id || '', description: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingBranch(null);
    setFormData({ name: '', courseId: '', description: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingBranch) {
      // Update existing branch
      const updatedBranches = branches.map(b => 
        b.id === editingBranch.id ? { ...b, ...formData } : b
      );
      setBranches(updatedBranches);
      localStorage.setItem('mgiter_branches', JSON.stringify(updatedBranches));
      setAlert({ type: 'success', message: 'Branch updated successfully!' });
    } else {
      // Add new branch
      const newBranch = { ...formData, id: Date.now() };
      const updatedBranches = [...branches, newBranch];
      setBranches(updatedBranches);
      localStorage.setItem('mgiter_branches', JSON.stringify(updatedBranches));
      setAlert({ type: 'success', message: 'Branch added successfully!' });
    }
    
    handleCloseModal();
    setTimeout(() => setAlert(null), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this branch?')) {
      const updatedBranches = branches.filter(b => b.id !== id);
      setBranches(updatedBranches);
      localStorage.setItem('mgiter_branches', JSON.stringify(updatedBranches));
      setAlert({ type: 'success', message: 'Branch deleted successfully!' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  const getCourseName = (courseId) => {
    const course = courses.find(c => c.id === courseId);
    return course ? course.name : 'Unknown';
  };

  return (
    <div className="manage-branches">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2><i className="bi bi-diagram-3 me-2"></i>Manage Branches</h2>
          <p className="text-muted mb-0">Add, edit, or remove branches</p>
        </div>
        <Button variant="success" onClick={() => handleOpenModal()}>
          <i className="bi bi-plus-circle me-1"></i> Add Branch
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
                <th>Course</th>
                <th>Branch Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((branch) => (
                <tr key={branch.id}>
                  <td>{branch.id}</td>
                  <td>
                    <span className="badge bg-primary">{getCourseName(branch.courseId)}</span>
                  </td>
                  <td><strong>{branch.name}</strong></td>
                  <td>{branch.description}</td>
                  <td>
                    <Button 
                      variant="outline-primary" 
                      size="sm" 
                      className="me-2"
                      onClick={() => handleOpenModal(branch)}
                    >
                      <i className="bi bi-pencil"></i>
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={() => handleDelete(branch.id)}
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
            {editingBranch ? 'Edit Branch' : 'Add New Branch'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Course</Form.Label>
              <Form.Select
                name="courseId"
                value={formData.courseId}
                onChange={handleChange}
                required
              >
                <option value="">Select Course</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Branch Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Enter branch name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                placeholder="Enter branch description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="success" type="submit">
              {editingBranch ? 'Update' : 'Add'} Branch
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageBranches;

