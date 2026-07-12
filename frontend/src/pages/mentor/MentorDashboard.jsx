import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import axios from "axios";

const MentorDashboard = () => {

    const navigate = useNavigate();

    useEffect(() => {

        const role = localStorage.getItem("role");

        if (role !== "mentor") {

            navigate("/login");
            return;

        }

    }, [navigate]);

    const markAttendance =
    async () => {

        try {

            const token =
                localStorage.getItem(
                    "token"
                );

            const response =
                await axios.post(

                    "http://127.0.0.1:8000/mentor/mark-attendance",

                    {},

                    {

                        headers: {

                            Authorization:
                            `Bearer ${token}`

                        }

                    }

                );

            alert(
                response.data.message
            );

        }
        catch(error){

            alert(
                "Failed to start attendance"
            );

        }

    };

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
                    Mentor Dashboard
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
                marginTop:"70px"
            }}>
                <Button  variant="outline-light"
                    onClick={() =>
                        navigate("/mentor/create-schedule")
                    }
                    style={{
                        fontSize:"20px",
                        width:"500px",
                        borderWidth:"1.5px",
                        borderRadius:"250px",
                        height:"60px"
                    }}
                >
                    Create Schedule
                </Button>

                <Button  variant="outline-light"
                    onClick={() =>
                        navigate("/mentor/view-schedule")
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
                        navigate("/mentor/view-attendance")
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

                <Button  variant="outline-light"
                    onClick={markAttendance}
                    style={{
                        fontSize:"20px",
                        width:"500px",
                        borderWidth:"1.5px",
                        borderRadius:"250px",
                        height:"60px"
                    }}
                >
                    Mark Attendance
                </Button>
            </div>             
        </div>

    );

};

export default MentorDashboard;