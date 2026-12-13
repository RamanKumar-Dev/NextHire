import {BrowserRouter as Router, Routes, Route} from 'react-router'
import Login from './features/auth/pages/Login'
import Register from './features/auth/pages/Register'
import { AuthProvider } from './features/auth/auth.context'
import Protected from './features/auth/components/protected'
import Home from './features/interview/pages/Home'
import Interview from './features/interview/pages/Interview'

function App() {
  return (
    <AuthProvider>
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Protected><Home /></Protected>} />
        <Route path="/interview/:interviewId" element={<Protected><Interview /></Protected>} />
      </Routes>
    </Router>
    </AuthProvider>
  )
}

export default App
