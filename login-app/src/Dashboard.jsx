/*export default function Dashboard() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>🎉 Login Successful!</h1>
      <p>Welcome to the dashboard 👋</p>

      {/* <button
        onClick={() => (window.location.href = "/")}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          cursor: "pointer"
        }}
      >
        Logout
//       </button> *///}
//     </div>
//   );
// }
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate("/");
    }
  }, []);

  return <h1>Welcome Dashboard</h1>;
}

