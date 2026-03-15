import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Courses from './pages/Courses';
import Branches from './pages/Branches';
import Ebooks from './pages/Ebooks';

// Admin Pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCourses from './pages/admin/ManageCourses';
import ManageBranches from './pages/admin/ManageBranches';
import ManageEbooks from './pages/admin/ManageEbooks';
import ManageUsers from './pages/admin/ManageUsers';

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Site Routes */}
        <Route path="/" element={
          <>
            <Header />
            <main className="flex-grow-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/branches/:courseId" element={<Branches />} />
                <Route path="/ebooks/:branchId" element={<Ebooks />} />
              </Routes>
            </main>
            <Footer />
          </>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="courses" element={<ManageCourses />} />
          <Route path="branches" element={<ManageBranches />} />
          <Route path="ebooks" element={<ManageEbooks />} />
          <Route path="users" element={<ManageUsers />} />
        </Route>
        
        {/* Admin Login (outside layout) */}
        <Route path="/admin/login" element={<AdminLogin />} />
      </Routes>
    </Router>
  );
}

export default App;

