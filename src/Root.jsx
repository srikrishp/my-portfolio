import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Navbar from "./components/Navbar";
import Projects from "./pages/Projects";
import Research from "./pages/Research";

function Root() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/projects"
          element={<><Navbar /><Projects /></>}
        />
        <Route
          path="/research"
          element={<><Navbar /><Research /></>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default Root;
