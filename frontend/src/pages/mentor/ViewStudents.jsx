import React,
{
    useEffect,
    useState
}
from "react";

import {
    useParams,
    useNavigate
}
from "react-router-dom";

import axios from "axios";

import Table
from "react-bootstrap/Table";

import Button
from "react-bootstrap/Button";


const ViewStudents = () => {

    const { scheduleId } =
        useParams();

    const navigate =
        useNavigate();

    const [students,
        setStudents] =
        useState([]);

    useEffect(() => {

        fetchStudents();

    }, []);

    const fetchStudents =
    async () => {

        try {

            const token =
                localStorage.getItem(
                    "token"
                );

            const response =
                await axios.get(

                    `http://127.0.0.1:8000/mentor/course/${scheduleId}/students`,

                    {

                        headers: {

                            Authorization:
                            `Bearer ${token}`

                        }

                    }

                );

            setStudents(
                response.data
            );

        }
        catch(error){

            alert(
                "Failed"
            );

        }

    };

    return(

        <div
            style={{
                padding:"30px"
            }}
        >

                <div 
                style={{
                    display:"flex",
                    justifyContent:"center"
                    }}
                >
                    <h2
                        style={{
                            color: "white",
                            textAlign: "center",
                            margin: 0,
                            flex:1
                        }}
                    >
                        Enrolled students
                    </h2>
                    <Button
                        variant="secondary"
                        onClick={() =>
                            navigate("/mentor/view-schedule")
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

                {/* <thead>

                    <tr>

                        <th>
                            Student
                        </th>

                    </tr>

                </thead> */}

                <tbody>

                    {
                        students.map(
                            (student) => (

                            <tr
                                key={student.id}
                            >

                                <td>

                                    {
                                        student.student_name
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

export default ViewStudents;