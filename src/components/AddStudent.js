import axios from "axios";
import { useState } from "react";

function AddStudent() {
    let[id,setId] = useState("");
    let[name,setName] = useState("");
    let[mark,setMark] = useState("");
    let[address,setAddress] = useState("");
    let[age,setAge] = useState("");

    let saveStudent = async (e)=>{
        e.preventDefault();

        let student = {
            id,
            name,
            mark,
            address,
            age
        }

    await axios.post("http://localhost:8051/students", student);

    alert("Student Added");

    }

    return(
        <>
        <h2>Add Student</h2>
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

export default AddStudent;