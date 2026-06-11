import { useState } from "react";
import axios from "axios";

function StudentViewById() {

    const [student, setStudent] = useState(null);
    const [id, setId] = useState("");

    const getStudent = async () => {
    if (!id) {
        alert("Please enter a student ID");
        return;
    }

    try {
        const response = await axios.get(
            `http://localhost:8051/students/${id}`
        );

        console.log(response);
        console.log(response.data);
        setStudent(response.data);
    } catch (error) {
        console.log(error);
        console.log(error.response);

        alert("Student not found");
        setStudent(null);
    }
};

    return (
        <>
            <h2>
                Enter Student ID:
                <input
                    type="text"
                    placeholder="Enter ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                />
            </h2>

            <button onClick={getStudent}>Search</button>

            <h2>Student Details</h2>

            {student && (
                <>
                    <h3>Student ID: {student.id}</h3>
                    <h3>Student Name: {student.name}</h3>
                    <h3>Student Mark: {student.mark}</h3>
                    <h3>Student Address: {student.address}</h3>
                    <h3>Student Age: {student.age}</h3>
                    <hr />
                </>
            )}
        </>
    );
}

export default StudentViewById;