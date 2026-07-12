import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

const Mark_attendance = () => {

    const navigate = useNavigate();

    const [attendance, setAttendance] = useState([]);
    const [searchName, setSearchName] = useState("");

    useEffect(() => {

        const role = localStorage.getItem("role");

        if (role !== "mentor") {

            navigate("/login");
            return;

        }

        fetchAttendance();

    }, [navigate]);

    const fetchAttendance = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await axios.get(
                    "http://127.0.0.1:8000/mentor/attendance",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

            setAttendance(
                response.data
            );

        }
        catch (error) {

            console.log(error);

            alert(
                "Failed to load attendance"
            );

        }

    };

    const searchAttendance =
    async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await axios.get(
                    `http://127.0.0.1:8000/mentor/attendance/student/${searchName}`,
                    {
                        headers: {
                            Authorization:
                            `Bearer ${token}`
                        }
                    }
                );

            setAttendance(
                response.data
            );

        }
        catch(error){

            alert(
                "Student not found"
            );

        }

    };

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <div style={{ padding: "30px" }}>

            <div
                style={{
                    position: "relative",
                    marginBottom: "20px"
                }}
            >

                <h2
                    style={{
                        color: "white",
                        textAlign: "center",
                        margin: 0
                    }}
                >
                    Mentor Dashboard
                </h2>

                <div
                    style={{
                        marginTop: "20px",
                        marginBottom: "20px",
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "15px",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}
                >

                    {/* Student Search */}
                    <div
                        style={{
                            display: "flex",
                            flex: "1 1 300px",
                            minWidth: "250px"
                        }}
                    >
                        <input
                            type="text"
                            placeholder="Enter Student Name"
                            value={searchName}
                            onChange={(e) =>
                                setSearchName(e.target.value)
                            }
                            style={{
                                flex: 1,
                                padding: "8px",
                                height: "44px",
                                border: "none"
                            }}
                        />

                        <Button
                            onClick={searchAttendance}
                            style={{
                                borderRadius: 0,
                                backgroundColor:"#000066",
                                borderColor: "#000066"
                            }}
                        >
                            Search
                        </Button>
                    </div>

                    {/* Date Search */}
                    <div
                        style={{
                            display: "flex",
                            flex: "1 1 300px",
                            minWidth: "250px"
                        }}
                    >
                        <input
                            type="text"
                            placeholder="Enter Date"
                            style={{
                                flex: 1,
                                padding: "8px",
                                height: "44px",
                                border: "none"
                            }}
                        />

                        <Button
                            style={{
                                borderRadius: 0,
                                backgroundColor:"#000066",
                                borderColor: "#000066"
                            }}
                        >
                            Search
                        </Button>
                    </div>

                    {/* Right-side buttons */}
                    <div
                        style={{
                            display: "flex",
                            gap: "10px",
                            flexWrap: "wrap"
                        }}
                    >
                        <Button
                            variant="secondary"
                            onClick={fetchAttendance}
                            style={{
                                backgroundColor:"#000066",
                                height:"44px",
                                borderColor: "#000066"
                            }}
                        >
                            Show All
                        </Button>

                        <Button
                            variant="danger"
                            onClick={logout}
                        >
                            Logout
                        </Button>
                    </div>

                </div>
            </div>

            <Table
                striped
                bordered
                hover
            >

                <thead>

                    <tr>

                        <th>ID</th>
                        <th>Student</th>
                        <th>Date</th>
                        <th>Time</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        attendance.map((row) => (

                            <tr key={row.id}>

                                <td>{row.id}</td>

                                <td>
                                    {row.student_name}
                                </td>

                                <td>
                                    {row.date}
                                </td>

                                <td>
                                    {row.time}
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </Table>

        </div>

    );

};

export default Mark_attendance;