import { useEffect, useState } from "react";
import axios from "axios";

function StudentView(){
    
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

    return(
        <>
       <h2>Student List</h2>
        {   
            students.map((student)=>(
                <>
                <h3>Student Id: {student.id}</h3>
                <h3>Student Name: {student.name}</h3>
                <h3>Student Mark: {student.mark}</h3>
                <h3>Student Address: {student.address}</h3>
                <h3>Student Age: {student.age}</h3>
                <hr/>
                </>
                
            ))

        } 
        </>
    )   

}

export default StudentView;