import React,
{
    useState
}
from "react";

import {
    useParams,
    useNavigate
}
from "react-router-dom";

import axios from "axios";

import Button from "react-bootstrap/Button";


const AddStudent = () => {

    const { scheduleId } =
        useParams();

    const navigate =
        useNavigate();

    const [studentName,
        setStudentName] =
        useState("");

    const addStudent =
    async () => {

        try {

            const token =
                localStorage.getItem(
                    "token"
                );

            await axios.post(

                `http://127.0.0.1:8000/mentor/course/${scheduleId}/student`,

                {

                    student_name:
                    studentName

                },

                {

                    headers: {

                        Authorization:
                        `Bearer ${token}`

                    }

                }

            );

            alert(
                "Student added"
            );

            setStudentName("");

        }
        catch(error){

            alert(

                error.response?.data?.detail ||

                "Failed"

            );

        }

    };

    return(

        <div
            style={{
                padding:"30px",
                textAlign:"center"
            }}
        >

            <h2
                style={{
                    color:"white",
                    marginBottom:"50px"
                }}
            >
                Add Student
            </h2>

            <input

                type="text"

                placeholder=
                "Enter Student Username"

                value={
                    studentName
                }

                onChange={
                    (e) =>
                    setStudentName(
                        e.target.value
                    )
                }

                style={{
                    width:"300px",
                    padding:"10px"
                }}
            />

            <br /><br />

            <Button
                onClick={addStudent}
                style={{
                    backgroundColor:"#bf3b7f",
                    border:"None"
                }}
            >
                Add
            </Button>

            <Button

                variant="secondary"

                onClick={() =>
                    navigate(
                        "/mentor/view-schedule"
                    )
                }

                style={{
                    marginLeft:"10px",
                    backgroundColor:"#850756",
                    border:"none"
                }}

            >
                Back
            </Button>

        </div>
    );

};

export default AddStudent;