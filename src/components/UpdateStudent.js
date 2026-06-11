import axios from "axios";
import { useState } from "react";

function UpdateStudent() {
    let[id,setId] = useState("");
    let[name,setName] = useState("");
    let[mark,setMark] = useState("");
    let[address,setAddress] = useState("");
    let[age,setAge] = useState(" ");

    let saveStudent = async (e)=>{
        e.preventDefault();

    const response = await axios.get(
        `http://localhost:8051/students/${id}`
    );

    const existingStudent = response.data;

    const student = {
        id: existingStudent.id,
        name: name.trim() !== "" ? name : existingStudent.name,
        mark: mark.trim() !== "" ? mark : existingStudent.mark,
        address: address.trim() !== "" ? address : existingStudent.address,
        age: age.trim() !== "" ? age : existingStudent.age
    };

    await axios.put(
        `http://localhost:8051/students/${id}`,
        student
    );

    alert("Student Updated");
};

    return(
        <>
        <h2>Update Student</h2>
        <form>
        <input type="text" placeholder="Enter id" onChange={(e)=>{setId(e.target.value)}}/><br/><br/><br/>
        <input type="text" placeholder="Enter Name" onChange={(e)=>{setName(e.target.value)}}/><br/><br/><br/>
        <input type="text" placeholder="Enter Mark" onChange={(e)=>{setMark(e.target.value)}}/><br/><br/><br/>
        <input type="text" placeholder="Enter Address" onChange={(e)=>{setAddress(e.target.value)}}/><br/><br/><br/>
        <input type="text" placeholder="Enter Age" onChange={(e)=>{setAge(e.target.value)}}/><br/><br/><br/>

        <button onClick={saveStudent}>Save</button>
        </form>
        </>
    )
}

export default UpdateStudent;