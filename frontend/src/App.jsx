import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NeoDev from "../pages/NeoDevSolutions";
import '../src/App.css'

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<NeoDev />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
