import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const API = "http://localhost:5000/api/auth";

  const registerUser = async () => {
    try {
      const res = await axios.post(`${API}/register`, {
        username,
        email,
        password,
      });
      setMessage(res.data.message);
    } catch (err) {
      setMessage("Registration Failed");
    }
  };

  const loginUser = async () => {
    try {
      const res = await axios.post(`${API}/login`, {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      setMessage("Login Successful");
    } catch (err) {
      setMessage("Login Failed");
    }
  };

  return (
    <div className="container">
      <h1>JWT AUTHENTICATION</h1>

      <input
        type="text"
        placeholder="Enter Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="buttons">
        <button onClick={registerUser}>Register</button>
        <button onClick={loginUser}>Login</button>
      </div>
      <p>{message}</p>
    </div>
  );
}

export default App;
