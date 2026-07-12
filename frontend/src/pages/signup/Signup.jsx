import React, { useState } from "react";
import "./Signup.css";

import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import Button from "react-bootstrap/Button";

import { Link, useNavigate } from "react-router-dom";

import axios from "axios";


const Signup = () => {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");

    const handleSignup = async () => {

        try {

            const response = await axios.post(
                "http://127.0.0.1:8000/signup",
                {
                    username,
                    password,
                    role
                }
            );

            alert(response.data.message);
            navigate("/login");

        }
        catch(error){

            alert(
                error.response?.data?.detail ||
                "Signup failed"
            );

        }

    };

    return (
    <div className="signup-page">
        <div className='addUser'>
            <h3>Sign Up</h3>
            <div className='inputGroup'>
                <input
                    type="text"
                    id="name"
                    autoComplete='off'
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username"
                />
                <input
                    type="password"
                    id='pwd'
                    autoComplete='off'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                />
                <DropdownButton
                    id="dropdown-button"
                    title={role || "Role"}
                >
                    <Dropdown.Item
                        onClick={() => setRole("mentor")}
                    >
                        Mentor
                    </Dropdown.Item>
                    <Dropdown.Item
                        onClick={() => setRole("student")}
                    >
                        Student
                    </Dropdown.Item>
                </DropdownButton>
                <Button
                    variant="light"
                    onClick={handleSignup}
                >
                    Sign Up
                </Button>
            </div>
            <div className='login'>
                <p>
                    Already have an account?{" "}
                    <Link to="/login" className="login-button">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    </div>
    )
}

export default Signup