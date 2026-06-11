import { useEffect, useState } from "react";
import axios from "axios";
function DeleteStudent(){
    let[students,setStudents] = useState([]);

    //Mounting Phase
    useEffect(()=>{
        getStudents();
    },[]);

    let getStudents = ()=>{
        axios.get("http://localhost:8051/students").then((response)=>{
            setStudents(response.data);
        }).catch((error)=>{
            console.log(error);
        });
    }

    let deleteStudent = async(id)=>{
        axios.delete(`http://localhost:8051/students/${id}`);
    }

    return(
    //    <h2>Student List</h2>
    //     {
    //         students.map((student)=>(
    //             <>
    //             <h3>Student Id: {student.id}</h3>
    //             <h3>Student Name: {student.name}</h3>
    //             <h3>Student Mark: {student.mark}</h3>
    //             <h3>Student Address: {student.address}</h3>
    //             <h3>Student Age: {student.age}</h3>
    //             <hr/>
    //     }        
    //         ))
        
                <table border={5}>
                    <thead>
                        <th>ID</th>
                        <th>NAME</th>
                        <th>MARK</th>
                        <th>ADDRESS</th>
                        <th>AGE</th>
                        <th>ACTION</th>
                    </thead>
                    <tbody>
                        {
                            students.map((student)=>(
                                <tr>
                                    <td>{student.id}</td>
                                    <td>{student.name}</td>
                                    <td>{student.mark}</td>
                                    <td>{student.address}</td>
                                    <td>{student.age}</td>
                                    <td>
                                        <button onClick={()=>deleteStudent(student.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
                

                    

        
    )
}

export default DeleteStudent;