import { Route, Routes } from 'react-router'
import AdminHome from './pages/AdminHome.tsx'
import Home from './pages/Home.tsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<AdminHome />} />
    </Routes>
  )
}

export default App
