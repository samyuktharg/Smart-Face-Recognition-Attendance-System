import React, { useState } from "react";
import "./Login.css";
import Button from "react-bootstrap/Button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            const formData =
            new URLSearchParams();

            formData.append(
                "username",
                username
            );

            formData.append(
                "password",
                password
            );

            const response =
            await axios.post(
                "http://127.0.0.1:8000/login",
                formData
            );

            localStorage.setItem(
                "token",
                response.data.access_token
            );

            localStorage.setItem(
                "role",
                response.data.role
            );

            // Redirect
            if(response.data.role === "mentor"){

                navigate("/mentor");

            }
            if(response.data.role === "student"){

                console.log("Student detected");


                navigate("/student");

            }

        } catch (error) {

            alert(
                error.response?.data?.detail ||
                "Login failed"
            );

        }
    };

    return (
        <div className="login-page">

            <div className='checkUser'>

                <h3>Log In</h3>

                <div className='inputGroup'>

                    <input
                        type='text'
                        id='name'
                        autoComplete='off'
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder='Username'
                    />

                    <input
                        type='password'
                        id='pwd'
                        autoComplete='off'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder='Password'
                    />

                    <Button
                        variant="light"
                        onClick={handleLogin}
                    >
                        Login
                    </Button>

                </div>

                <div className='signup'>
                    <p>
                        Don't have an account?{" "}
                        <Link to="/" className="signup-button">
                            Sign up
                        </Link>
                    </p>
                </div>

            </div>

        </div>
    )
}

export default Login