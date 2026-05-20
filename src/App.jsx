import { BrowserRouter as Router, Routes, Route } from 'react-router' 
import Home from './pages/Home' 
import Login from './pages/Login'
import Data from './pages/Data' 

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/data" element={<Data />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
