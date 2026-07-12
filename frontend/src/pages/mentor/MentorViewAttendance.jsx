import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import * as XLSX from "xlsx";

const MentorViewAttendance = () => {

    const navigate = useNavigate();

    const [attendance, setAttendance] = useState([]);
    const [searchCourse, setSearchCourse] = useState("");
    const [searchName, setSearchName] = useState("");
    const [searchDate, setSearchDate] = useState("");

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

                    "http://127.0.0.1:8000/mentor/attendance/search",

                    {

                        params: {

                            course_name:
                                searchCourse || undefined,

                            student_name:
                                searchName || undefined,

                            date:
                                searchDate || undefined

                        },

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
                "No attendance found"
            );

        }

    };

    const exportToExcel = () => {

        const exportData =
            attendance.map(row => ({

                Student:
                    row.student_name,

                Course:
                    row.course_name,

                Date:
                    row.date,

                Day:
                    row.day,

                Time:
                    row.time,
                
                Status:
                    row.status

            }));

        const worksheet =
            XLSX.utils.json_to_sheet(
                exportData
            );

        const workbook =
            XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(

            workbook,

            worksheet,

            "Attendance"

        );

        XLSX.writeFile(

            workbook,

            "attendance.xlsx"

        );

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
                    Attendance Records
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

                    <input
                        type="text"
                        placeholder="Enter Course Name"
                        value={searchCourse}
                        onChange={(e) =>
                            setSearchCourse(e.target.value)
                        }
                        style={{
                            width:"220px",
                            padding: "8px",
                            height: "44px",
                            border: "none",
                            borderRadius:"5px"
                        }}
                    />


                    <input
                        type="text"
                        placeholder="Enter Student Name"
                        value={searchName}
                        onChange={(e) =>
                            setSearchName(e.target.value)
                        }
                        style={{
                            width:"220px",
                            padding: "8px",
                            height: "44px",
                            border: "none",
                            borderRadius:"5px"
                        }}
                    />


                    <input
                        type="text"
                        placeholder="Enter Date"
                        value={searchDate}
                        onChange={(e) =>
                            setSearchDate(e.target.value)
                        }
                        style={{
                            width:"220px",
                            padding: "8px",
                            height: "44px",
                            border: "none",
                            borderRadius:"5px"
                        }}
                    />

                    <Button
                        variant="secondary"
                        onClick={searchAttendance}
                        style={{
                            height:"44px",
                            backgroundColor:"#bf3b7f",
                            borderColor: "#bf3b7f"
                        }}
                    >
                        Search
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={fetchAttendance}
                        style={{
                            backgroundColor:"#bf3b7f",
                            height:"44px",
                            borderColor: "#bf3b7f"
                        }}
                    >
                        Show All
                    </Button>

                    <Button
                        variant="success"
                        onClick={exportToExcel}
                        style={{
                            backgroundColor:"#bf3b7f",
                            height:"44px",
                            borderColor: "#bf3b7f"
                        }}
                    >
                        Export as Excel
                    </Button>

                    <Button
                        variant="secondary"
                        onClick={() =>
                            navigate("/mentor")
                        }
                        style={{
                            backgroundColor:"#850756",
                            borderColor:"#850756",
                            height:"44px"
                        }}
                    >
                        Back
                    </Button>

                    <Button
                        variant="danger"
                        onClick={logout}
                    >
                        Logout
                    </Button>
                    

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
                        <th>Course</th>
                        <th>Date</th>
                        <th>Day</th>
                        <th>Time</th>
                        <th>Status</th>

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
                                    {row.course_name}
                                </td>

                                <td>
                                    {row.date}
                                </td>

                                <td>
                                    {row.day}
                                </td>

                                <td>
                                    {row.time}
                                </td>

                                <td>
                                    {row.status}
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </Table>

        </div>

    );

};

export default MentorViewAttendance;