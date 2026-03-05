import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Reset from "./Reset";
import "./Login.css";   // <-- add this line

export default function Login() {
  const [username, setUser] = useState("");
  const [password, setPass] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (data.success) {
        alert("Login Successful!");
        navigate("/dashboard");
      } else {
        alert("Invalid Username or Password");
      }

    } catch (err) {
      console.error(err);
      alert("Server not responding");
    }
  };

  return (
        <div
      style={{
         backgroundImage: "url('/public/fdashboard.jpg')",
        // backgroundImage: "url('/public/Myimg.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
  

    <form onSubmit={handleLogin} className="login-container">
      <input type="text" placeholder="Username" onChange={e => setUser(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPass(e.target.value)} />
      <button type="submit">Login</button>

      <div className="reset-container">
        <Reset />
      </div>
    </form>
    </div>
  );
}

// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Reset from "./Reset";
// import "./Login.css";

// export default function Login() {
//   const [username, setUser] = useState("");
//   const [password, setPass] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
// //http://10.222.225.103:5000/login
//     try {
//       const res = await fetch("http://localhost:5000/login", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ username, password })
//       });

//       const data = await res.json();

//       if (data.success) {
//         alert("Login Successful!");
//         navigate("/dashboard");
//       } else {
//         alert(data.message);
//       }

//     } catch (err) {
//       console.error(err);
//       alert("Server not responding");
//     }
//   };

//   return (
//     <div
//       style={{
//         backgroundImage: "url('/public/fdashboard.jpg')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         height: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center"
//       }}
//     >
//       <form onSubmit={handleLogin} className="login-container">
//         <input
//           type="text"
//           placeholder="Username"
//           onChange={e => setUser(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           onChange={e => setPass(e.target.value)}
//           required
//         />
//         <button type="submit">Login</button>

//         <div className="reset-container">
//           <Reset />
//         </div>
//       </form>
//     </div>
//   );
// }
