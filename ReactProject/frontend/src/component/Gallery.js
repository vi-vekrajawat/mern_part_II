import { useEffect, useState } from "react"
import axios from "axios"

function Gallery() {
    const [state, setState] = useState([])
    const [data,setData] =useState({
        name:"",
        image:""
    })
    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await axios.get("http://localhost:3000/api/get")
                console.log(data.data)
                setState(data.data)
            } catch (error) {
                alert("Something is Error", error)
            }
        }
        loadData()
    },[])

    const handleData = async(event)=>{
        try {
            event.preventDefault()
            if(data.name&&data.image){
                const formData = new FormData()
                formData.append("name",data.name)
                formData.append("image",data.image)
                const res = await axios.post(`http://localhost:3000/api`,formData,{
                    headers:{"Content-Type":"multipart/form-data"},
                })
                alert("data sent")

            }
            else{
                alert("Every field is required")
            }
            
        } catch (error) {
            console.log(error)
        }
    }
    return <>
        <p>This is Gallery</p>
        <div>
            {state?.map((img,index)=>{return <div key={img._id}>
                <p>{img?.name}</p>
                {/* <p>{img.image}</p> */}
                <img src={`http://localhost:3000/${img.image}`} alt="" height="100px" width="100px"/>
                 <div>
                <video src={`http://localhost:3000/${img?.image}`} controls></video>
            </div>
            </div> })}
        </div>

        <div>
            <form action="" onSubmit={handleData}>
            <div>
            <input type="text" placeholder="ENter name" onChange={(event)=>setData({...data,name:event.target.value})} />
            </div>
            <div>
                <input type="file" placeholder="Upload File" onChange={(event)=>setData({...data,image:event.target.files[0]})} />
            </div>
           
            <div>
                <button>Submit</button>
            </div>
        </form>
        </div>
    </>
}

export default Gallery