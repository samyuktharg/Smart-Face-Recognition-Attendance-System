import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import axios from "axios";

const StudentDashboard = () => {

    const navigate = useNavigate();

    useEffect(() => {

        const role = localStorage.getItem("role");

        if (role !== "student") {

            navigate("/login");
            return;

        }

    }, [navigate]);

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <div style={{ padding: "30px" }}>

            <div style={{
                display:"flex",
                justifyContent:"center"
            }}>
                <h2
                    style={{
                        color: "white",
                        textAlign: "center",
                        margin: 0,
                        flex:1
                    }}
                >
                    Student Dashboard
                </h2>

                <Button
                    variant="danger"
                    onClick={logout}
                >
                    Logout
                </Button>
            </div>

            <div style={{
                display:"flex",
                flexDirection:"column",
                alignItems:"center",
                gap:"40px",
                marginTop:"140px"
            }}>

                <Button  variant="outline-light"
                    onClick={() =>
                        navigate("/student/view-schedule")
                    }
                    style={{
                        fontSize:"20px",
                        width:"500px",
                        borderWidth:"1.5px",
                        borderRadius:"250px",
                        height:"60px"
                    }}
                >
                    View Schedule
                </Button>

                <Button  variant="outline-light"
                    onClick={() =>
                        navigate("/student/view-attendance")
                    }
                    style={{
                        fontSize:"20px",
                        width:"500px",
                        borderWidth:"1.5px",
                        borderRadius:"250px",
                        height:"60px"
                    }}
                >
                    View Attendance
                </Button>

            </div>             
        </div>

    );

};

export default StudentDashboard;