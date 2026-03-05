// App.jsx (Ensure the Weather route is included)

import { Routes, Route } from "react-router-dom";
import FarmerDashboard from "./FarmerDashboard";
import FarmerData from "./pages/FarmerData";
import CropData from "./pages/CropData";
import PestData from "./pages/PestData";
import CityData from "./pages/CityData";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Weather from "./pages/Weather"; // <--- Import the new component
import CitySelect from "./pages/CitySelect";  
import FarmerProfile from "./pages/Farmerprofile";    
function App() {
  
  return (
    
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<FarmerDashboard />} />
        <Route path="/farmer-data" element={<FarmerData />} />
        <Route path="/crop-data" element={<CropData />} />
        <Route path="/pesticides/:name" element={<PestData />} />
        <Route path="/CityData" element={<CityData/>}/>
       
        {/* 🔥 DYNAMIC ROUTE: The value after /weather/ will be captured as 'name' */}
        <Route path="/weather/:name" element={<Weather />} /> 
        <Route path="/select-city" element={<CitySelect />} /> 
      </Routes>
    
  );
}

export default App;