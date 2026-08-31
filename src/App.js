import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from '../src/Pages/Homepage';
import ServicePage from '../src/Pages/ServicesPage';
import MyBookingPage from '../src/Pages/MyBookingPage';
import SupportPage from '../src/Pages/SupportPage';

function App() {
  return (
    
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/service" element={<ServicePage />} />
      <Route path="/mybooking" element={<MyBookingPage />} />
      <Route path="/support" element={<SupportPage />} />
      
     </Routes>
     </BrowserRouter>
    
  );
}

export default App;
