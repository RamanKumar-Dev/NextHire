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
      </Routes>
    </Router>
    </AuthProvider>
  )
}

export default App
