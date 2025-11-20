import { useState } from "react"

function Assign22() {
    const [number,setNumber] = useState([0])
    return <>

        <p>. Increment and Decrement Numeric State Value</p>
        <button className="btn btn-info" style={{height:"50px",width:"80px"}} onClick={()=>setNumber(parseInt(number)+1)}>
            Increment
        </button>
        <div className="text-center bg-warning" style={{height:"50px",width:"50px"}}>
            {number}

        </div>
        <button className="btn btn-success" style={{height:"50px",width:"85px"}} onClick={()=>setNumber(parseInt(number)-1)}>

            decrement
        </button>

        <hr className="bg-danger"></hr>

    </>
}

export default Assign22