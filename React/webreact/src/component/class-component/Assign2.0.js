import { useState } from "react"

function Assign21(){
    const [num,setNum] = useState([6])
    return<>
    <p>
        Create numeric state and change its value on button click event.
    </p>
    <button className="btn btn-danger" style={{width:"100px"}} onClick={()=>setNum(parseInt(num)+1)}>
        Click
    </button>
    <div className="bg-success text-center" style={{height:"50px",width:"50px",}}>
        {num}
    </div>
    <hr className="bg-danger"></hr>
    </>
}

export default Assign21