import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { lazy, Suspense } from 'react'
const Navbar = lazy(() => import('./components/Navbar'))
const Header = lazy(() => import('./components/Header'))
const Login = lazy(() => import('./components/Login'))
const Register = lazy(() => import('./components/Register'))
const VerifyCode = lazy(() => import('./components/VerifyCode'))
const Dashboard = lazy(() => import('./service/Dashboard'))
const Settings = lazy(() => import('./service/Settings'))
const Store = lazy(() => import('./components/Store'))
const AdminStore = lazy(() => import('./components/store/AdminStore'))
const NotFound = lazy(() => import('./components/NotFound'))
const ProtectedRoute = lazy(() => import('./protected/ProtectedRoute'))
const AdminProtectedRoute = lazy(() => import('./protected/AdminProtectedRoute'))
const AdminRoutes = lazy(() => import('./admin/adminRoutes'))
import { ToastContainer } from 'react-toastify';

function Layout() {
  const location = useLocation()

  return (
    <>
      <ToastContainer />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="min-h-screen"
        >
          <Suspense>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Header />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/verify" element={<VerifyCode />} />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/store" element={<Store />} />
              <Route
                path="/admin/*"
                element={
                  <AdminProtectedRoute>
                    <AdminRoutes />
                  </AdminProtectedRoute>
                }
              />
              <Route
                path="/settings"
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
