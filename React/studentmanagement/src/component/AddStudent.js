import axios from "axios"
import { useState } from "react"
import Backend from "./Backend"
import { useNavigate } from "react-router-dom"
import BackendAxios from "./BackendAxios"
import { toast, ToastContainer } from "react-toastify"
// import { getCurrentUser } from "./Auth"

function AddStudent() {
    // const user = getCurrentUser()
    const navigate = useNavigate()
    const [data, setData] = useState({
        name: "",
        email: "",
        course: ""
    })
    const handleSubmit = async (event) => {
        try {
            event.preventDefault()
            const studentData = await axios.post(Backend.ADD_STUDENT, data)
            console.log(data)
            // alert("student added")
            toast("add student successfully")
            // if (user)
            setTimeout(() => {
                navigate('/student-portal')

            }, 1000)
        }
        catch (err) {
            console.log(err)
        }
    }
    return <>
        <ToastContainer></ToastContainer>

        <div className="bg-dark text-white text-center fs-1 fst-italic">
            <small>Add Student</small>
        </div>
        <div className="container">
            <form action="" className="form" onSubmit={handleSubmit}>
                <div className="col-md-4 mt-5 p-3" style={{ marginLeft: "350px" }}>
                    <div className="mt-2">
                        <input style={{ border: "1px dashed limegreen", placeholder:"red" }} className="form-control" onChange={(event) => setData({ ...data, name: event.target.value })} type="text" placeholder="Enter name" name="" id="" required />

                    </div>
                    <div className="mt-2">
                        <input style={{ border: "1px dashed limegreen" }} className="form-control" onChange={(event) => setData({ ...data, email: event.target.value })} type="email" placeholder="Enter email" required />
                    </div>
                    <div className=" col mt-2">
                        <input style={{ border: "1px dashed limegreen" }} onChange={(event) => setData({ ...data, course: event.target.value })} className="form-control" type="text" placeholder="Enter course" required />
                    </div>
                    <div  >
                        <button className="btn btn-primary mt-2"> Add Student</button>
                    </div>
                </div>
            </form>
        </div>
    </>
}
export default AddStudent