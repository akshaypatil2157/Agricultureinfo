// import React, { useState } from "react";


// function CityData() {

//   const data = {
//     Maharashtra: ["Mumbai", "Pune", "Bhusawal", "Nashik"],
//     Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
//     Karnataka: ["Bangalore", "Mysore", "Mangalore", "Hubli"]
//   };

//   const [selectedState, setSelectedState] = useState("");
//   const [cities, setCities] = useState([]);

//   const handleStateChange = (e) => {
//     const state = e.target.value;
//     setSelectedState(state);
//     setCities(data[state] || []);
//   };

//   return (
//       <div
//       style={{
//         backgroundImage: "url('/public/farmerdata.png')",
//         backgroundSize: "cover",
//         backgroundPosition: "center", 
//         height: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center"
//       }}
//     >
//     <div>
//       <h2>State and City Dropdown</h2>

//       {/* State Dropdown */}
//       <select value={selectedState} onChange={handleStateChange}>
//         <option value="">Select State</option>
//         {Object.keys(data).map((state, index) => (
//           <option key={index} value={state}>
//             {state}
//           </option>
//         ))}
//       </select>

//       <br /><br />

//       {/* City Dropdown */}
//       <select>
//         <option value="">Select City</option>
//         {cities.map((city, index) => (
//           <option key={index} value={city}>
//             {city}
//           </option>
//         ))}
//       </select>
//     </div>
//     </div>
//   );
// }

// export default CityData;
// import React, { useState } from "react";

// function CityData() {

//   const data = {
//     Maharashtra: ["Mumbai", "Pune", "Bhusawal", "Nashik"],
//     Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
//     Karnataka: ["Bangalore", "Mysore", "Mangalore", "Hubli"]
//   };

//   const [selectedState, setSelectedState] = useState("");
//   const [cities, setCities] = useState([]);
//   const [selectedCity, setSelectedCity] = useState("");
//   {selectedCity === "Bhusawal" && (
//   <button onClick={openBhusawalMap}>View Map</button>
// )}

//   const handleStateChange = (e) => {
//     const state = e.target.value;
//     setSelectedState(state);
//     setCities(data[state] || []);
//     setSelectedCity(""); // reset city when state changes
//   };

//   const handleCityChange = (e) => {
//     setSelectedCity(e.target.value);
//   };

//   return (
//     <div
//       style={{
//         backgroundImage: "url('/farmerdata.png')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         height: "100vh",
//         display: "flex",
//         justifyContent: "space-around",
//         alignItems: "center"
//       }}
//     >

//       {/* Left Side Dropdown Section */}
//       <div>
//         <h2>State and City Dropdown</h2>

//         {/* State Dropdown */}
//         <select value={selectedState} onChange={handleStateChange}>
//           <option value="">Select State</option>
//           {Object.keys(data).map((state, index) => (
//             <option key={index} value={state}>
//               {state}
//             </option>
//           ))}
//         </select>

//         <br /><br />

//         {/* City Dropdown */}
//         <select value={selectedCity} onChange={handleCityChange}>
//           <option value="">Select City</option>
//           {cities.map((city, index) => (
//             <option key={index} value={city}>
//               {city}
//             </option>
//           ))}
//         </select>
//       </div>

//       {/* Right Side Display Section */}
//       <div style={{
//         backgroundColor: "white",
//         padding: "20px",
//         borderRadius: "10px",
//         minWidth: "250px"
//       }}>
//         <h3>Selected Data</h3>
//         <p><strong>State:</strong> {selectedState || "Not Selected"}</p>
//         <p><strong>City:</strong> {selectedCity || "Not Selected"}</p>
//       </div>

//     </div>
//   );
// }

// export default CityData;
import React, { useState } from "react";

function CityData() {

  const data = {
    Maharashtra: ["Gojore", "Pune", "Bhusawal", "Nashik"],
    Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
    Karnataka: ["Bangalore", "Mysore", "Mangalore", "Hubli"]
  };

  const [selectedState, setSelectedState] = useState("");
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");

  const handleStateChange = (e) => {
    const state = e.target.value;
    setSelectedState(state);
    setCities(data[state] || []);
    setSelectedCity("");
  };

  const handleCityChange = (e) => {
    const city = e.target.value;
    setSelectedCity(city);

    // 🔥 Open map when city selected
    if (city) {
      const mapUrl = `https://www.google.com/maps/place/${city}`;
      window.open(mapUrl, "_blank");
    }
  };

  return (
    <div
      style={{
        backgroundImage: "url('/farmerdata.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        fontSize: "30px"
      }}
    >
      {/* Left Side Dropdown Section */}
      <div>
        <h2>State and City Dropdown</h2>

        {/* State Dropdown */}
        <select value={selectedState} onChange={handleStateChange}>
          <option value="">Select State</option>
          {Object.keys(data).map((state, index) => (
            <option key={index} value={state}>
              {state}
            </option>
          ))}
        </select>

        <br /><br />

        {/* City Dropdown */}
        <select value={selectedCity} onChange={handleCityChange}>
          <option value="">Select City</option>
          {cities.map((city, index) => (
            <option key={index} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Right Side Display Section */}
      <div style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "10px",
        minWidth: "250px"
      }}>
        <h3>Selected Data</h3>
        <p><strong>State:</strong> {selectedState || "Not Selected"}</p>
        <p><strong>City:</strong> {selectedCity || "Not Selected"}</p>
      </div>

    </div>
  );
}

export default CityData;