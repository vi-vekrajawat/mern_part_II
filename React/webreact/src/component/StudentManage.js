import { useState } from "react"
import StudentData from "./StudentData"
function StudentManage() {
    const [data, setData] = useState(StudentData)
    const [field, setField] = useState(["rollNumber", "name", "email", "city", "branch", "chem", "math", "phy"])

const handleSubmit = () =>{
    
}
    // const AddStudent = () =>{
    //     const rollNu = prompt("Enter Roll number")
    //     const stdName = prompt("Enter name")
    //     const stdEmail = prompt("Enter Email")
    //     const stdCity = prompt("Enter city name")
    //     const stdBranch = prompt("Enter branch")
    //     const stdchem = prompt("Enter chemistry")
    //     const stdMath = prompt("Enter Math name")
    //     const stdPhy = prompt("Enter physic  name")

    //     const newData = [(rollNu,stdName,stdEmail,stdCity,stdBranch,stdchem,stdMath,stdPhy)]

    //     setData([...data,newData])
    // }
    return <>
        <div className="container">
            
            <div className="row d-flex">
                <div className="col-md-3">
                    <button className="btn btn-primary" onClick={AddStudent}>ADD</button>
                </div>
                <div className="col-md-3">

                    <button className="btn btn-success">Read</button>
                </div>
               
                <div className="col-md-3 ">
                    <button className="btn btn-danger">Delete</button>

                </div>

            </div>

        </div><br />
        <table className="table">

            <thead>
                <tr>
                    {field.map((f, index) => { return <td key={index}>{f}</td> })}
                </tr>
            </thead>
            <tbody>
                {data.map((std, index) => {
                    return <tr>
                        <td>{std.rollnumber}</td>
                        <td>{std.name}</td>
                        <td>{std.email}</td>
                        <td>{std.city}</td>

                        <td>{std.branch}</td>
                        <td>{std.chemistry}</td>
                        <td>{std.physics}</td>
                        <td>{std.maths}</td>
                    </tr>
                })}
            </tbody>

        </table>

        <p>for Adding Student</p>
        <form action="" onSubmit={handleSubmit}>
            <div>
                <input type="text" placeholder="Enter name" />
            </div>
            <div>
                <input type="text" placeholder="Enter Roll number" name="" id="" />
            </div>
            <div>
                <input type="text" placeholder="Enter city" />
            </div>
            <div>
                <input type="text"  placeholder="enter brnach" />
            </div>
            <div>
                <input type="text" placeholder="Enter email" />
            </div>
            <div>
                <input type="text" placeholder="Enter chemistry name" name="" id="" />
            </div>
            <div>
                <input type="text" placeholder="Enter physics" />
            </div>
            <div>
                <input type="text" placeholder="Enter math" />
            </div>
            <div>
                <button className="btn btn-primary">Add Student</button>
                <button className="btn btn-warning">Update</button>
            </div>
        </form>
    </>
}
export default StudentManage
