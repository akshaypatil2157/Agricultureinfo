import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FarmerProfile from "./Farmerprofile";

export default function FarmerData() {

  const navigate = useNavigate();

  const [farmerName, setFarmerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [village, setVillage] = useState("");
  const [code712, setCode712] = useState("");

  const saveFarmer = async (e) => {
    e.preventDefault();

    const res = await fetch
    ("http://localhost:5000/api/save-farmer", {                            
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        farmer_name: farmerName,
        mobile_number: mobile,
        village_name: village,
        code_7_12: code712
      })
    });

    const data = await res.json();

    if (data.success) {
      alert("Farmer saved successfully!");
      navigate("/dashboard");
    } else {
      alert("Error saving farmer");
    }
  };

  return (
      <div
      style={{
        backgroundImage: "url('/public/fdashboard.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <FarmerProfile>


      </FarmerProfile>
    <div style={{ padding: "200px" }}>
      <h2>Farmer Data</h2>

      <form onSubmit={saveFarmer} style={{ display:"flex", flexDirection:"column", width:"300px",height:"500px" }}>
       
        <label>Farmer Name:</label>
        <input 
          type="text" value={farmerName}
          onChange={(e) => setFarmerName(e.target.value)} required 
          className="input-box"
               />

        <label>Mobile Number:</label>
        <input type="text" value={mobile}
               onChange={(e) => setMobile(e.target.value)} required />

        <label>Village Name:</label>
        <input type="text" value={village}
               onChange={(e) => setVillage(e.target.value)} required />

        <label>7/12 Code:</label>
        <input type="text" value={code712}
               onChange={(e) => setCode712(e.target.value)} required />

        <button type="submit" style={{ marginTop:"20px" }}>Submit</button>

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          style={{ marginTop:"10px" }}
        >
          Back
        </button>
        
      </form>
    </div>
    </div>
  );
}
