import logo from "./logo.svg";
import "./App.css";
import Headers from "./Components/Headers";
import Footer from "./Components/Footer";
import Home from "./Components/Home";
import Abayas from "./Components/Abayas";
import About from "./Components/About";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Headers />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/abayas" element={<Abayas />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </BrowserRouter>

      <Footer></Footer>
    </div>
  );
}

export default App;
