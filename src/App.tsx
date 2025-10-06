
import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/unprotected/login/LoginPage'
import Register from './pages/unprotected/register/RegisterPage'
import Learning from './pages/protected/learning/LearningPage'
import DashboardPage from './pages/protected/dashboard/Dashboard'
import QuizzesPage from './pages/protected/quizzes/QuizzesPage'
import ClassesPage from './pages/protected/classes/ClassesPage'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/learning" element={<Learning />} />
        <Route path="/meeting" element={<DashboardPage />} />
        <Route path="/quizzes" element={<QuizzesPage />} />
        <Route path="/classes" element={<ClassesPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
