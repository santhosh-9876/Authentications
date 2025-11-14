import React, { useState } from "react";
import axios from "axios";

const Register = () => {
    const [data, setData] = useState({
        username: "",
        email: "",
        password: "",
        confirm_password: "",
    });

    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [error, setError] = useState("");

    // handle input change
    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value,
        });
    };

    // handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isLoading) return;

        setIsLoading(true);
        setError("");
        setSuccessMessage("");

        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/auth/register/",
                data
            );

            console.log("Success:", response.data);

            const res = response.data;

            // 🔥 Check for backend errors (even if status = 200)
            if (res.username) {
                setError(res.username[0]);
                return;
            }

            if (res.email) {
                setError(res.email[0]);
                return;
            }

            // 🔥 CHECK FOR NON FIELD ERRORS
            if (res.non_field_errors) {
                setError(res.non_field_errors[0]);
                return;
            }

            // If no error → success
            setSuccessMessage("Registration Successfully!");
        }

        catch (error) {
            console.error("Error:", error.response?.data);

            if (error.response && error.response.data) {
                const errorData = error.response.data;

                // Get first field name (e.g., "username")
                const field = Object.keys(errorData)[0];

                // Get first error message for that field
                const message = errorData[field][0];

                setError(message);
            } else {
                setError("Something went wrong");
            }
        }
        finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            {error && (
                <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>
            )}

            {successMessage && (
                <p style={{ color: "green", marginBottom: "10px" }}>
                    {successMessage}
                </p>
            )}

            <h2>Register</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={data.username}
                    onChange={handleChange}
                />{" "}
                <br /><br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={data.email}
                    onChange={handleChange}
                />{''}
                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={data.password}
                    onChange={handleChange}
                />{''}
                <br /><br />

                <input
                    type="password"
                    name="confirm_password"
                    placeholder="Confirm Password"
                    value={data.confirm_password}
                    onChange={handleChange}
                />{''}
                <br /><br />

                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Registering..." : "Register"}
                </button>
            </form>
        </div>
    );
};

export default Register;
