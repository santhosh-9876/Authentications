import React, { useState } from 'react'
import axios from "axios";

const Login = () => {

  const [data, setData] = useState({
    username: '',
    password: ""
  });

  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  // handleChange
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  // handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");

    if (isLoading) return;
    setIsLoading(true);

   try {
  const response = await axios.post(
    "http://127.0.0.1:8000/auth/login/",
    data
  );

  console.log("Login Success:", response.data);

  // Handle backend errors inside 200 response
  if (response.data.non_field_errors) {
    setError(response.data.non_field_errors[0]);
    return;
  }

  // 🔥 Extract tokens
  const accessToken = response.data.access;
  const refreshToken = response.data.refresh;

  if (!accessToken) {
    setError("Access token missing from backend");
    return;
  }

  // 🔥 Save in browser
  localStorage.setItem("access_token", accessToken);
  localStorage.setItem("refresh_token", refreshToken);
  localStorage.setItem("username", response.data.username);

  setSuccessMessage("Login Successfully!");

} catch (error) {
  console.log("Error:", error.response?.data);

  if (error.response && error.response.data) {
    const errorData = error.response.data;
    const firstField = Object.keys(errorData)[0];
    const message = errorData[firstField][0];
    setError(message);
  } else {
    setError("Something went wrong");
  }
} finally {
  setIsLoading(false);
}
  }

  return (
    <div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name='username'
          placeholder='username'
          onChange={handleChange}
          value={data.username}
        />
        <br /><br />

        <input
          type="password"
          name='password'
          placeholder='password'
          onChange={handleChange}
          value={data.password}
        />
        <br /><br />

        <button type="submit" disabled={isLoading}>
          {isLoading ? "Login..." : "Login"}
        </button>
      </form>
    </div>
  )
}

export default Login;
