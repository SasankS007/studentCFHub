import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Home from './pages/Home'
import Companies from './pages/Companies'
import CompanyDetail from './pages/CompanyDetail'
import BoothMap from './pages/BoothMap'
import ResumeMatch from './pages/ResumeMatch'
import MyLists from './pages/MyLists'
import StudentInfo from './pages/StudentInfo'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<Home />} />
        <Route path="/companies" element={<Companies />} />
        <Route path="/companies/:id" element={<CompanyDetail />} />
        <Route path="/map" element={<BoothMap />} />
        <Route path="/resume" element={<ResumeMatch />} />
        <Route path="/lists" element={<MyLists />} />
        <Route path="/info" element={<StudentInfo />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
