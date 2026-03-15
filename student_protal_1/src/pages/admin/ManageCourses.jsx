import { useState, useEffect } from 'react';
import { Row, Col, Card, Table, Button, Modal, Form, Alert } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';

const ManageCourses = () => {
  const [searchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', icon: 'bi-book' });
  const [alert, setAlert] = useState(null);

  // LOAD COURSES FROM DATABASE
  const loadCourses = () => {
    fetch("http://localhost/api/courses/getCourses.php")
      .then(res => res.json())
      .then(data => {
        setCourses(data);
      })
      .catch(err => console.log(err));
  };

  useEffect(() => {
    loadCourses();

    if (searchParams.get('action') === 'add') {
      handleOpenModal();
    }
  }, [searchParams]);

  const handleOpenModal = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setFormData({
        name: course.name,
        description: course.description,
        icon: course.icon
      });
    } else {
      setEditingCourse(null);
      setFormData({ name: '', description: '', icon: 'bi-book' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingCourse(null);
    setFormData({ name: '', description: '', icon: 'bi-book' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ADD OR UPDATE COURSE
  const handleSubmit = (e) => {
    e.preventDefault();

    const url = editingCourse
      ? "http://localhost/api/courses/updateCourse.php"
      : "http://localhost/api/courses/addCourse.php";

    const payload = editingCourse
      ? { ...formData, id: editingCourse.id }
      : formData;

    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    })
      .then(res => res.json())
      .then(data => {

        if (data.status) {
          setAlert({
            type: "success",
            message: editingCourse
              ? "Course updated successfully!"
              : "Course added successfully!"
          });

          loadCourses(); // reload from DB
        } else {
          setAlert({
            type: "danger",
            message: "Operation failed"
          });
        }

        handleCloseModal();
        setTimeout(() => setAlert(null), 3000);
      });
  };

  // DELETE COURSE
  const handleDelete = (id) => {

    if (!window.confirm("Are you sure you want to delete this course?")) return;

    fetch("http://localhost/api/courses/deleteCourse.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ id: id })
    })
      .then(res => res.json())
      .then(data => {

        if (data.status) {
          setAlert({
            type: "success",
            message: "Course deleted successfully!"
          });

          loadCourses();
        }

        setTimeout(() => setAlert(null), 3000);
      });
  };

  return (
    <div className="manage-courses">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2><i className="bi bi-book me-2"></i>Manage Courses</h2>
          <p className="text-muted mb-0">Add, edit, or remove courses</p>
        </div>
        <Button variant="primary" onClick={() => handleOpenModal()}>
          <i className="bi bi-plus-circle me-1"></i> Add Course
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
                <th>Icon</th>
                <th>Name</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.id}>
                  <td>{course.id}</td>
                  <td><i className={`bi ${course.icon} fs-5`}></i></td>
                  <td><strong>{course.name}</strong></td>
                  <td>{course.description}</td>
                  <td>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-2"
                      onClick={() => handleOpenModal(course)}
                    >
                      <i className="bi bi-pencil"></i>
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(course.id)}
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

      {/* Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingCourse ? "Edit Course" : "Add New Course"}
          </Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit}>
          <Modal.Body>

            <Form.Group className="mb-3">
              <Form.Label>Course Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Enter course name"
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
                placeholder="Enter course description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Icon</Form.Label>
              <Form.Control
                type="text"
                name="icon"
                placeholder="bi-book"
                value={formData.icon}
                onChange={handleChange}
              />
            </Form.Group>

          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingCourse ? "Update" : "Add"} Course
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>

    </div>
  );
};

export default ManageCourses;