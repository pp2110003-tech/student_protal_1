import { useState, useEffect, useRef } from 'react';
import { Card, Table, Button, Modal, Form, Alert, Row, Col } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';

const ManageEbooks = () => {
  const [searchParams] = useSearchParams();
  const [ebooks, setEbooks] = useState([]);
  const [branches, setBranches] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEbook, setEditingEbook] = useState(null);
  const [formData, setFormData] = useState({ 
    title: '', 
    author: '', 
    branchId: '', 
    description: '',
    fileName: '',
    fileData: '',
    fileType: '',
    fileSize: ''
  });
  const [alert, setAlert] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // Default ebooks
  const defaultEbooks = [
    { id: 1, title: 'Data Structures', author: 'ABC Author', branchId: 1, description: 'Complete DS Guide', fileName: '', fileData: '', fileType: '', fileSize: '' },
    { id: 2, title: 'Operating Systems', author: 'XYZ Author', branchId: 1, description: 'OS Fundamentals', fileName: '', fileData: '', fileType: '', fileSize: '' },
    { id: 3, title: 'Database Management', author: 'PQR Author', branchId: 2, description: 'DBMS Guide', fileName: '', fileData: '', fileType: '', fileSize: '' },
  ];

  useEffect(() => {
    // Load ebooks from localStorage or use defaults
    const storedEbooks = localStorage.getItem('mgiter_ebooks');
    if (storedEbooks) {
      setEbooks(JSON.parse(storedEbooks));
    } else {
      setEbooks(defaultEbooks);
      localStorage.setItem('mgiter_ebooks', JSON.stringify(defaultEbooks));
    }

    // Load branches
    const storedBranches = localStorage.getItem('mgiter_branches');
    if (storedBranches) {
      setBranches(JSON.parse(storedBranches));
    } else {
      setBranches([
        { id: 1, name: 'Computer Science' },
        { id: 2, name: 'Information Technology' },
        { id: 3, name: 'Electronics' },
      ]);
    }

    // Check if we need to open modal for adding
    if (searchParams.get('action') === 'add') {
      handleOpenModal();
    }
  }, [searchParams]);

  const handleOpenModal = (ebook = null) => {
    if (ebook) {
      setEditingEbook(ebook);
      setFormData({ 
        title: ebook.title || '', 
        author: ebook.author || '', 
        branchId: ebook.branchId || '', 
        description: ebook.description || '',
        fileName: ebook.fileName || '',
        fileData: ebook.fileData || '',
        fileType: ebook.fileType || '',
        fileSize: ebook.fileSize || ''
      });
    } else {
      setEditingEbook(null);
      setFormData({ title: '', author: '', branchId: '', description: '', fileName: '', fileData: '', fileType: '', fileSize: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingEbook(null);
    setFormData({ title: '', author: '', branchId: '', description: '', fileName: '', fileData: '', fileType: '', fileSize: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle file selection
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      processFile(file);
    }
  };

  // Process and store file
  const processFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const fileData = e.target.result;
      setFormData({
        ...formData,
        fileName: file.name,
        fileData: fileData,
        fileType: file.type,
        fileSize: formatFileSize(file.size)
      });
    };
    reader.readAsDataURL(file);
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  // Drag and drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      processFile(file);
    }
  };

  // Remove file
  const handleRemoveFile = () => {
    setFormData({
      ...formData,
      fileName: '',
      fileData: '',
      fileType: '',
      fileSize: ''
    });
  };

  // Download/view file
  const handleDownload = (ebook) => {
    if (ebook.fileData) {
      const link = document.createElement('a');
      link.href = ebook.fileData;
      link.download = ebook.fileName || 'ebook';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingEbook) {
      // Update existing ebook
      const updatedEbooks = ebooks.map(e => 
        e.id === editingEbook.id ? { ...e, ...formData } : e
      );
      setEbooks(updatedEbooks);
      localStorage.setItem('mgiter_ebooks', JSON.stringify(updatedEbooks));
      setAlert({ type: 'success', message: 'E-Book updated successfully!' });
    } else {
      // Add new ebook
      const newEbook = { ...formData, id: Date.now() };
      const updatedEbooks = [...ebooks, newEbook];
      setEbooks(updatedEbooks);
      localStorage.setItem('mgiter_ebooks', JSON.stringify(updatedEbooks));
      setAlert({ type: 'success', message: 'E-Book added successfully!' });
    }
    
    handleCloseModal();
    setTimeout(() => setAlert(null), 3000);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this E-Book?')) {
      const updatedEbooks = ebooks.filter(e => e.id !== id);
      setEbooks(updatedEbooks);
      localStorage.setItem('mgiter_ebooks', JSON.stringify(updatedEbooks));
      setAlert({ type: 'success', message: 'E-Book deleted successfully!' });
      setTimeout(() => setAlert(null), 3000);
    }
  };

  const getBranchName = (branchId) => {
    const branch = branches.find(b => b.id === branchId);
    return branch ? branch.name : 'Unknown';
  };

  // Get file icon based on type
  const getFileIcon = (fileType) => {
    if (fileType.includes('pdf')) return 'bi-file-pdf';
    if (fileType.includes('word') || fileType.includes('document')) return 'bi-file-word';
    if (fileType.includes('excel') || fileType.includes('sheet')) return 'bi-file-excel';
    if (fileType.includes('image')) return 'bi-file-image';
    if (fileType.includes('text')) return 'bi-file-text';
    return 'bi-file-earmark';
  };

  return (
    <div className="manage-ebooks">
      <div className="page-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2><i className="bi bi-journal-bookmark me-2"></i>Manage E-Books</h2>
          <p className="text-muted mb-0">Upload, add, edit, or remove E-Books with file attachments</p>
        </div>
        <Button variant="warning" onClick={() => handleOpenModal()} className="text-dark">
          <i className="bi bi-plus-circle me-1"></i> Add E-Book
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
                <th>Title</th>
                <th>Author</th>
                <th>Branch</th>
                <th>File</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ebooks.map((ebook) => (
                <tr key={ebook.id}>
                  <td>{ebook.id}</td>
                  <td><strong>{ebook.title}</strong></td>
                  <td>{ebook.author}</td>
                  <td>
                    <span className="badge bg-success">{getBranchName(ebook.branchId)}</span>
                  </td>
                  <td>
                    {ebook.fileData ? (
                      <Button 
                        variant="outline-success" 
                        size="sm"
                        onClick={() => handleDownload(ebook)}
                        title="Download File"
                      >
                        <i className={`bi ${getFileIcon(ebook.fileType)} me-1`}></i>
                        {ebook.fileSize}
                      </Button>
                    ) : (
                      <span className="text-muted">No file</span>
                    )}
                  </td>
                  <td>{ebook.description}</td>
                  <td>
                    <Button 
                      variant="outline-primary" 
                      size="sm" 
                      className="me-2"
                      onClick={() => handleOpenModal(ebook)}
                    >
                      <i className="bi bi-pencil"></i>
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={() => handleDelete(ebook.id)}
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
      <Modal show={showModal} onHide={handleCloseModal} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>
            {editingEbook ? 'Edit E-Book' : 'Add New E-Book'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Title</Form.Label>
                  <Form.Control
                    type="text"
                    name="title"
                    placeholder="Enter book title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Author</Form.Label>
                  <Form.Control
                    type="text"
                    name="author"
                    placeholder="Enter author name"
                    value={formData.author}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Branch</Form.Label>
                  <Form.Select
                    name="branchId"
                    value={formData.branchId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Branch</option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                placeholder="Enter book description"
                value={formData.description}
                onChange={handleChange}
                rows={2}
              />
            </Form.Group>

            {/* File Upload Section */}
            <Form.Group className="mb-3">
              <Form.Label>Upload File (PDF, Word, Excel, Images, etc.)</Form.Label>
              
              {/* Drag and Drop Zone */}
              <div 
                className={`file-upload-zone ${dragActive ? 'drag-active' : ''} ${formData.fileName ? 'has-file' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                style={{
                  border: '2px dashed #ccc',
                  borderRadius: '10px',
                  padding: '30px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  backgroundColor: dragActive ? '#e8f4ff' : '#fafafa',
                  transition: 'all 0.3s ease'
                }}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  style={{ display: 'none' }}
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.gif"
                />
                
                {formData.fileData ? (
                  <div className="file-preview">
                    <i className={`bi ${getFileIcon(formData.fileType)} fs-1 text-success`}></i>
                    <p className="mb-1 mt-2"><strong>{formData.fileName}</strong></p>
                    <p className="text-muted mb-2">{formData.fileSize}</p>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveFile();
                      }}
                    >
                      <i className="bi bi-x-circle me-1"></i> Remove
                    </Button>
                  </div>
                ) : (
                  <div className="file-upload-prompt">
                    <i className="bi bi-cloud-arrow-up fs-1 text-muted"></i>
                    <p className="mb-1 mt-2">Drag and drop your file here</p>
                    <p className="text-muted mb-2">or click to browse</p>
                    <p className="text-muted small">Supported: PDF, Word, Excel, PowerPoint, Images, Text</p>
                  </div>
                )}
              </div>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button variant="warning" type="submit" className="text-dark">
              {editingEbook ? 'Update' : 'Add'} E-Book
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default ManageEbooks;

