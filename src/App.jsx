import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PortalLayout from './hub/PortalLayout';
import Dashboard from './hub/Dashboard';
import Subscriptions from './hub/Subscriptions';
import Payments from './hub/Payments';
import Profile from './hub/Profile';
import HomeLayout from './layouts/HomeLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Orders from './hub/Orders';
import Invoices from './hub/Invoices';
import ChangePassword from './hub/ChangePassword'

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomeLayout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      {/* Protected Portal Routes */}
      <Route
        path="/portal"
        element={
          <ProtectedRoute>
            <PortalLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="payments" element={<Payments />} />
        <Route path="orders" element={<Orders />} />
        <Route path="profile" element={<Profile />} />
        <Route path="invoices" element={<Invoices />} />
        <Route path="/portal/change-password" element={<ChangePassword />} />
        <Route path="settings" element={<div>Settings Page</div>} />
      </Route>
    </Routes>
  );
}

export default App;