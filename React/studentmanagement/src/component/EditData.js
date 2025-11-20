import axios from "axios"
import { useState } from "react"
import Backend from "./Backend"
import { useNavigate, useParams } from "react-router-dom"
import BackendAxios from "./BackendAxios"

function EditData() {
    const { id } = useParams()
    console.log(id)
    const navigate = useNavigate()
    const [data, setData] = useState({
        name: "",
        email: "",
        course: ""
    })
    const handleSubmit = async (event) => {
        try {
            event.preventDefault()
            const studentData = await axios.put(`${Backend.EDIT}/${id}`, data)
            console.log(`${Backend.EDIT}/${id}`, data)
            console.log(studentData)
            console.log(data)
            alert("student added")
            navigate('/student-portal')
        }
        catch (err) {
            console.log(err)
        }
    }
    return <>
        <div className="container  mt-3">
            <div  style={{boxShadow:"0px 10px 10px 0px yellow",height:"300px",width:"700px",marginLeft:"200px"}}>
                <div className="col-md-4 mt-5 p-3" style={{marginLeft:"200px"}}  >
                <form action="" className="form" onSubmit={handleSubmit}>
                    <div className="mt-2" >
                        <input className="form-control" value={data.name} onChange={(event) => setData({ ...data, name: event.target.value })} type="text" placeholder="Edit name" name="" id="" />
                    </div>
                    <div className="mt-2">
                        <input className="form-control" value={data.email} onChange={(event) => setData({ ...data, email: event.target.value })} type="email" placeholder="Edit email" />
                    </div>
                    <div className="mt-2">
                        <input value={data.course} onChange={(event) => setData({ ...data, course: event.target.value })} className="form-control" type="text" placeholder="Edit course" />
                    </div>
                    <div>
                        <button className="mt-2 btn btn-outline-dark">Save</button>
                    </div>
                </form>
            </div>
            </div>
        </div>
    </>
}
export default EditData