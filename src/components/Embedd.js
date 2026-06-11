import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddStudent from "./AddStudent";
import UpdateStudent from "./UpdateStudent";
import DeleteStudent from "./DeleteStudent";
import StudentViewById from "./StudentViewById";
import StudentView from "./StudentView";

function Embedd() {
    return (
        <div class="container">
            <div class="buttons">
                <BrowserRouter>
                <center>
                    <h1><b>Student Management System</b></h1><br/><br/><br/>
                    <Link to="/AddStudent">Add Student</Link>
                    <Link to="/DeleteStudent">Delete Student</Link>
                    <Link to="/StudentView">View Students</Link>
                    <Link to="/StudentViewById">View Student By ID</Link>
                    <Link to="/UpdateStudent">Update Student</Link>

                    <br/><br/><br/>

                    <Routes>
                        <Route path="/AddStudent" element={<AddStudent/>} />
                        <Route path="/DeleteStudent" element={<DeleteStudent/>} />
                        <Route path="/StudentView" element={<StudentView/>} />
                        <Route path="/StudentViewById" element={<StudentViewById/>} />
                        <Route path="/UpdateStudent" element={<UpdateStudent/>} />
                        </Routes>
                </center>
                </BrowserRouter>
            </div>
        </div>
    );
}

export default Embedd;