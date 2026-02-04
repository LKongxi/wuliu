import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/auth';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import GraveList from './pages/GraveList';
import GraveDetail from './pages/GraveDetail';
import GraveCreate from './pages/GraveCreate';
import GraveEdit from './pages/GraveEdit';
import Worship from './pages/Worship';
import Reminders from './pages/Reminders';
import Layout from './components/Layout';

// 保护路由组件
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <Layout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/graves" element={<GraveList />} />
                <Route path="/graves/create" element={<GraveCreate />} />
                <Route path="/graves/:id" element={<GraveDetail />} />
                <Route path="/graves/:id/edit" element={<GraveEdit />} />
                <Route path="/graves/:id/worship" element={<Worship />} />
                <Route path="/reminders" element={<Reminders />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
