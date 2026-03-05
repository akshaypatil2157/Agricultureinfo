import { useState } from "react";
import axios from 'axios';

export default function CropData() {
  const [cropName, setCropName] = useState("");
  const [weight, setWeight] = useState("");
  const [rate, setRate] = useState("");
  const [total, setTotal] = useState("");
 // const axios = require('axios');
  const calculateTotal = () => {
    const w = parseInt(weight);
    const r = parseInt(rate);

    if (isNaN(w) || isNaN(r)) {
      alert("Enter valid numeric values!");
      return;
    }
    setTotal(w * r);
  };

  const submitData = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/crop/save", {
        crop_name: cropName,
        crop_weight: weight,
        crop_rate: rate,    
        crop_total: total
      });

      alert("Crop Data Saved!");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div
      style={{
        backgroundImage: "url('/public/farmerdata.png')",
        backgroundSize: "cover",
        backgroundPosition: "center", 
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      
    <div style={{ padding: "20px", width: "400px", margin: "auto" }}>
      <h2>Crop Data Entry</h2>
<form onSubmit={submitData} style={{ display:"flex", flexDirection:"column", width:"300px" }}>
       
      <label>Crop Name</label>
      <input type="text" value={cropName} onChange={(e) => setCropName(e.target.value)}
        className="input-box"
      />

      <label>Weight</label>
      <input
        type="number"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}required
        className="input-box"
      />

      <label>Rate</label>
      <input
        type="number"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
        className="input-box"
      />

      <label>Total</label>
      <input
        type="text"
        value={total}
        readOnly
        className="input-box"
      /><br/>

      <button type="button" onClick={calculateTotal}>Calculate</button>
      <br/>
      <button type="submit" onClick={submitData}>Submit</button>
      </form>
    </div>
    </div>  
  );
}
