import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home       from "./pages/Home";
import Experience from "./pages/Experience";
import Project    from "./pages/Project";
import About      from "./pages/About";
import Navbar     from "./components/Navbar";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/project"    element={<Project />} />
        <Route path="/about"      element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;