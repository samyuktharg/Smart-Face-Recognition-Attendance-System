import React, {useEffect,useState} from "react";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import Table from "react-bootstrap/Table";

import Button from "react-bootstrap/Button";

const MentorViewSchedule = () => {

    const navigate =
        useNavigate();

    const [schedules,
        setSchedules] =
        useState([]);

    useEffect(() => {

        const role =
            localStorage.getItem("role");

        if (role !== "mentor") {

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

                    "http://127.0.0.1:8000/mentor/schedule",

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
                        navigate("/mentor")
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
                        <th>
                            Actions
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
                                <td>
                                    <div style={{
                                        display:"flex",
                                    }}>
                                        <Button

                                            size="sm"

                                            onClick={() =>
                                                navigate(
                                                    `/mentor/course/${schedule.id}/students`
                                                )
                                            }

                                            style={{
                                                marginRight:"10px",
                                                flex:1,
                                                backgroundColor:"#bf3b7f",
                                                border:"None"
                                            }}
                                        >
                                            View Students
                                        </Button>

                                        <Button

                                            size="sm"

                                            variant="success"

                                            onClick={() =>
                                                navigate(
                                                    `/mentor/course/${schedule.id}/add-student`
                                                )
                                            }
                                            style={{
                                                backgroundColor:"#850756",
                                                border:"None",
                                                flex:1
                                            }}
                                        >
                                            Add Student
                                        </Button>
                                    </div>
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </Table>

        </div>

    );

};

export default MentorViewSchedule;