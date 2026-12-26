
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    function validateForm() {

        if (!email || !password) {
            return "Please fill in all fields";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            return "Please enter a valid email";
        }

        if (password.length < 6) {
            return "Password must contain at least 6 characters";
        }

        return "";
    }

    async function handleSubmit(e) {

        e.preventDefault();

        setError("");
        setSuccess("");

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        try {

            setLoading(true);

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/login`,
                {
                    email,
                    password
                }
            );

            setSuccess(response.data.message);

            setTimeout(() => {
                navigate("/dashboard");
            }, 1000);

        } catch (err) {

            if (err.response) {
                setError(err.response.data.message);
            } else {
                setError("Unable to connect to server. Please try again.");
            }

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">

            <div className="login-card">

                <h1>Nova<span>Space.</span></h1>

                <p className="subtitle">
                    Welcome back! Sign in to continue.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {error && (
                        <p className="error">{error}</p>
                    )}

                    {success && (
                        <p className="success">{success}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                </form>

                <p className="footer-text">
                    Your space. Your journey.
                </p>

            </div>

        </div>
    );
}

export default Login;
