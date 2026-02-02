import { Routes, Route } from "react-router-dom"; 
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Pizza from "./pages/Pizza";


const App = () => {
  return (
    <div style={{ backgroundColor: "#e9ecef88", minHeight: "100vh" }}>
      <Navbar />
      <main>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pizza/p001" element={<Pizza />} />
          
         
          
          
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;