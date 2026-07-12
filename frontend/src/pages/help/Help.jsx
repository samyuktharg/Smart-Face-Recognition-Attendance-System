import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";

const Help = () => {

    const navigate = useNavigate();

    return (

        <div
            style={{
                padding:"30px",
                color:"white",
                maxWidth:"900px",
                margin:"auto"
            }}
        >

            <h1>
                Help
            </h1>

            <hr />

            <h3>Student</h3>

            <ul>

                <li>Students have to perform face registration by clicking 30 photos of themselves at the time of signup.</li>

                <li>Students can login and view their schedule and attendance records.</li>

            </ul>


            <h3>Mentor</h3>

            <p>
                Mentors can:
            </p>

            <ul>

                <li>Create schedules (Use the clock to set the start and end times)</li>

                <li>View their schedules</li>

                <li>Add students to courses</li>

                <li>View attendance</li>

                <li>Export attendance to Excel</li>

                <li>Mark attendance</li>

            </ul>

            <h3>
                Attendance Rules
            </h3>

            <ul>

                <li>
                    Attendance can only be marked by the mentor when a schedule is active.
                </li>

                <li>
                    Only students enrolled in that course by the mentor are considered.
                </li>

                <li>
                    Recognized students are marked Present.
                </li>

                <li>
                    Others are marked Absent.
                </li>

                <li>
                    Late comers can be updated from Absent to Present if attendance is taken again before the schedule ends.
                </li>

            </ul>

            <Button
                onClick={() => navigate(-1)}
                style={{ height:"40px",backgroundColor:"#850756",border:"None"}}
            >
                Back
            </Button>

        </div>

    );

};

export default Help;