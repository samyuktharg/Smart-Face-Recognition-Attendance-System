import React, { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import axios from "axios";

import Button from "react-bootstrap/Button";

const CreateSchedule = () => {

    const navigate = useNavigate();

    const [courseName, setCourseName] =useState("");

    const [day, setDay] =useState("Monday");

    const [startTime, setStartTime] =useState("");

    const [endTime, setEndTime] =useState("");

    useEffect(() => {

        const role =
            localStorage.getItem("role");

        if (role !== "mentor") {

            navigate("/login");

        }

    }, [navigate]);

    const createSchedule =async () => {

        try {
            if (!courseName ||!startTime ||!endTime) 
            {
                alert("Please fill all fields");
                return;
            }

            if (startTime >= endTime) 
            {
                alert("End time must be after start time");
                return;

            }

            const token =
                localStorage.getItem("token");

            const response =
                await axios.post(

                    "http://127.0.0.1:8000/mentor/schedule",

                    {
                        course_name:
                            courseName,

                        day:

                            day,

                        start_time:
                            startTime,

                        end_time:
                            endTime
                    },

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

            setCourseName("");
            setStartTime("");
            setEndTime("");

        }
        catch(error){

            alert(
                error.response?.data?.detail ||
                "Failed to create schedule"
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

            <h2 style={{
                textAlign:"center",
                marginBottom:"30px"
            }}>
                Create Schedule
            </h2>

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",

                    width: "100%",
                    maxWidth: "700px",

                    margin: "0 auto"
                }}
            >

                <label htmlFor="name">Enter Course Name:</label>
                <input
                    type="text"
                    id="name"
                    value={courseName}
                    onChange={(e) =>
                        setCourseName(
                            e.target.value
                        )
                    }
                    style={{

                        height: "40px",
                        border: "none",
                        borderRadius: "5px",
                        padding:"5px",
                        outline:"None",

                    }}
                />

                <label htmlFor="day">Select day:</label>
                <select 
                    value={day}
                    onChange={(e) =>
                        setDay(
                            e.target.value
                        )
                    }
                    id="day"
                    style={{

                        height: "40px",
                        border: "none",
                        borderRadius: "5px",
                        padding:"5px",
                        outline:"None"

                    }}
                >

                    <option>
                        Monday
                    </option>

                    <option>
                        Tuesday
                    </option>

                    <option>
                        Wednesday
                    </option>

                    <option>
                        Thursday
                    </option>

                    <option>
                        Friday
                    </option>

                    <option>
                        Saturday
                    </option>

                    <option>
                        Sunday
                    </option>

                </select>
                
                <label htmlFor="start">Select start time:</label>
                <input

                    type="time"

                    id="start"

                    value={startTime}

                    onChange={(e) =>
                        setStartTime(
                            e.target.value
                        )
                    }

                    onKeyDown={(e) =>
                        e.preventDefault()
                    }

                    style={{

                        height: "40px",
                        border: "none",
                        borderRadius: "5px",
                        padding:"5px"

                    }}

                />

                <label htmlFor="end">Select end time:</label>
                <input

                    type="time"

                    id="end"

                    value={endTime}

                    onChange={(e) =>
                        setEndTime(
                            e.target.value
                        )
                    }

                    onKeyDown={(e) =>
                        e.preventDefault()
                    }

                    style={{

                        height: "40px",
                        border: "none",
                        borderRadius: "5px",
                        padding:"5px"

                    }}

                />

                <Button
                    onClick={createSchedule}
                    style={{ height:"40px", backgroundColor:"#bf3b7f", border:"None"}}
                >
                    Create Schedule
                </Button>

                <Button
                    onClick={() =>
                        navigate("/mentor")
                    }
                    style={{ height:"40px",backgroundColor:"#850756",border:"None"}}
                >
                    Back
                </Button>

            </div>

        </div>

    );

};

export default CreateSchedule;