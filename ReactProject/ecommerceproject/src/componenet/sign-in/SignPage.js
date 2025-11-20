import axios from "axios"
import { createContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Backend from "../../apis/Backend"
import { toast } from "react-toastify"

function SignPage() {


    const navigate = useNavigate()
    const [state,setState] = useState({
        email:"",
        password:""
    })

const submission = async(event)=>{
try{
    event.preventDefault()
    if(state.email&&state.password){
    let response = await axios.post(Backend.SIGN_IN,state)
    sessionStorage.setItem("current-user",JSON.stringify(response.data.user))
    console.log(response)
    toast.success("Login successfully")
    navigate('/')
    }
    else{
        console.log("Enter correct credentails")
        toast.error("something is error in credentials")
    }
}
catch(err){
    console.log("something is error")
    console.log(err)

}
}
    return<>
        {/* <form onSubmit={submission}>
            <div className="form-row d-flex align-items-center justify-content-center " style={{height:"100px" , width:"600px", marginLeft:"300px", marginTop:"200px",boxShadow:"10px 10px 10px 10px grey"}}>
                <div className="col-auto" style={{marginLeft:"10px"}}>
                    <input onChange={(event)=>setState({...state,email:event.target.value})} type="email" className="form-control mb-2" id="inlineFormInput" placeholder="email@gmail.com" />
                </div>
                <div className="col-auto">
                    <div className="input-group mb-2 " style={{marginLeft:"10px"}}>
                        <input onChange={(event)=>setState({...state,password:event.target.value})} type="text" className="form-control" id="inlineFormInputGroup" placeholder="password" />
                    </div>
                </div>
                <div className="col-auto " style={{marginLeft:"20px"}}>
                    <button type="submit" className="btn btn-primary mb-2 ">Submit</button>
                </div>
                <Link to="/sign-in" className="text-center mt-2">Create New Account</Link>
            </div>
        </form> */}

        
    </>

}

export default SignPage