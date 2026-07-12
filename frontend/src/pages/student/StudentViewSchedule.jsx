import React, {useEffect,useState} from "react";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import Table from "react-bootstrap/Table";

import Button from "react-bootstrap/Button";

const StudentViewSchedule = () => {

    const navigate =
        useNavigate();

    const [schedules,
        setSchedules] =
        useState([]);

    useEffect(() => {

        const role =
            localStorage.getItem("role");

        if (role !== "student") {

            navigate("/login");

            return;

        }

        fetchSchedules();

    }, [navigate]);

    const fetchSchedules =
    async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response =
                await axios.get(

                    "http://127.0.0.1:8000/student/schedule",

                    {
                        headers: {
                            Authorization:
                            `Bearer ${token}`
                        }
                    }
                );

            setSchedules(
                response.data
            );

        }
        catch(error){

            alert(
                "Failed to load schedules"
            );

        }

    };

    return (

        <div
            style={{
                padding: "30px",
                color: "white"
            }}
        >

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
                    Schedule
                </h2>
                <Button
                    variant="secondary"
                    onClick={() =>
                        navigate("/student")
                    }
                    style={{
                        marginBottom:"20px",
                        backgroundColor:"#850756",
                        border:"none"
                    }}
                >
                    Back
                </Button>

            </div>

            <Table
                striped
                bordered
                hover
            >

                <thead>

                    <tr>

                        <th>
                            Course
                        </th>

                        <th>
                            Day
                        </th>

                        <th>
                            Start
                        </th>

                        <th>
                            End
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        schedules.map(
                            (schedule) => (

                            <tr
                                key={
                                    schedule.id
                                }
                            >

                                <td>
                                    {
                                        schedule.course_name
                                    }
                                </td>

                                <td>
                                    {
                                        schedule.day
                                    }
                                </td>

                                <td>
                                    {
                                        schedule.start_time
                                    }
                                </td>

                                <td>
                                    {
                                        schedule.end_time
                                    }
                                </td>
                            </tr>

                        ))
                    }

                </tbody>

            </Table>

        </div>

    );

};

export default StudentViewSchedule;