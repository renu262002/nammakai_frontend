import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from '../src/Pages/Homepage';
import ServicePage from '../src/Pages/ServicesPage';
import MyBookingPage from '../src/Pages/MyBookingPage';
import SupportPage from '../src/Pages/SupportPage';
import BookingPage from "../src/Pages/BookingPage";
import EmergencyBookingPage from "../src/Pages/EmergencyBookingPage";

function App() {
  return (
    
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/service" element={<ServicePage />} />
      <Route path="/mybooking" element={<MyBookingPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/booking" element={<BookingPage />} />
      <Route path="/emergencybooking" element={<EmergencyBookingPage/>} />
      
     </Routes>
     </BrowserRouter>
    
  );
}

export default App;
