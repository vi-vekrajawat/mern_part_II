import axios from "axios"
import { use, useCallback, useEffect, useState } from "react"
import Backend from "./Backend"
import { useNavigate } from "react-router-dom"
import BackendAxios from "./BackendAxios"
import { debounce } from "lodash"

function StudentData({ student }) {
    const navigate = useNavigate()
    const [data1, setData] = useState([])
    const [search, setSearch] = useState("")
    useEffect(() => {
        loadData()
    }, [])

   
    useEffect(()=>{
        fetchToken();

    },[])

    // const filteredData = data.filter((student) => {
    //     return (
    //         student?.name.toLowerCase().includes(search.toLowerCase()) ||
    //         student?.email.toLowerCase().includes(search.toLowerCase()) ||
    //         student?.course.toLowerCase().includes(search.toLowerCase())
    //     )
    // }).sort((a, b) => a.name.localeCompare(b.name))

    const filterData = useCallback(
  debounce(async (query) => {
    if (!query.trim()) return;                 // don't hit API with only spaces
    const res = await axios.get(Backend.SEARCH_STUDENT, {
      params: { search: query }
    });
    setData(res.data.findStudent);             // <- must be the array
  }, 300),
  []
);

    const fetchToken=async()=>{
        try{
            const res = await axios.get(Backend.GET_TOKEN)
            console.log(res)
            localStorage.setItem("jwt",res.data.token)

        }
        catch(err){
            console.log(err)
        }
    }
     useEffect(()=>{
         if (search.trim() === "") loadData();
        filterData(search)
        return()=>filterData.cancel()
    },[search,filterData])

    const loadData = async () => {
        try {
            const jwtToken = localStorage.getItem('jwt')
            const response = await axios.get(Backend.ALL_DATA,{
                headers:{
                    Authorization: `Bearer ${jwtToken}`
                },

            })
            setData(response.data)
        }
        catch (err) {
            console.log(err)
        }
    }
    const ClickEvent = () => {
        navigate('/addStudent')
    }
    const deleteStudent = async (dltId) => {
        try{
        const response = await axios.delete(`${Backend.DELETE_STUDENT}/${dltId}`)
        loadData()
        console.log(response)
        }
        catch(err){
            console.log(err)
            window.alert("Something is wrong",err)
        }
    }
    const logouthandle = () => {
        localStorage.removeItem("token")
        navigate('/sign-in')
    }
    return <>
<div className="bg-success p-3 text-white">
  <div className="d-flex align-items-center justify-content-between flex-wrap">
    
    <input 
      placeholder="Search Student" 
      className="form-control" 
      style={{ width: "250px" }} 
      value={search} 
      onChange={(e) => setSearch(e.target.value)} 
    />

    <h5 className="text-center m-0 flex-grow-1" style={{ textAlign: "center" }}>
      Student Management System
    </h5>

    <button 
    style={{marginRight:"20px"}}
      className="btn btn-primary" 
      onClick={ClickEvent}
    >
      Add Student
    </button>

    <button 
      className="btn btn-danger" 
      onClick={logouthandle}
    >
      Log Out
    </button>
  </div>
</div>

        <div className="container mt-2">
            <div style={{ maxHeight: "400px", overflowY: "auto" }}>
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Course</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data1.map((student, index) => {
                            return <tr key={index}>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.course}</td>
                                <td style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                                    <button className="btn btn-success " onClick={() => navigate(`/edit-student/${student._id}`)}>Edit</button>

                                    <button className="btn btn-danger " onClick={() => deleteStudent(student._id)}>Delete</button></td>
                            </tr>
                        })}

                    </tbody>
                </table >
            </div>
        </div>
    </>
}

export default StudentData