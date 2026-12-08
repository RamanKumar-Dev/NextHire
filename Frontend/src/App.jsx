import {BrowserRouter as Router, Routes, Route} from 'react-router'
import Login from './features/auth/pages/Login'
import Register from './features/auth/pages/Register'
import { AuthProvider } from './features/auth/auth.context'

function App() {
  return (
    <AuthProvider>
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<h1 className="text-3xl font-bold underline">Home Page</h1>} />
      </Routes>
    </Router>
    </AuthProvider>
  )
}

export default App
