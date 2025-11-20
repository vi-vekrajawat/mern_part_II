import { useState } from "react"
import Backend from "../../apis/Backend"
import axios from "axios"
import { toast, ToastContainer } from "react-toastify";
import { Link, useNavigate } from "react-router-dom"

function SignupPage(){
    const navigate = useNavigate()
    const [state,setState] = useState({
        name:"",
        email:"",
        password:"",
        contact:""

    })

    const submitHandle = async(event)=>{
        try{
            event.preventDefault()
        let response = await axios.post(Backend.SIGN_UP,state)
        toast.success(response.data.message)
        console.log("Singup sunccesssfully Check your email and verify your account")
        setState({
            name:"",
            email:"",
            password:"",
            contact:""
        })
        navigate('/sign-in')
    }
    catch(error){
        console.log("Someting is err")
        console.log(error)
        toast.error("OOPs! Something went wrong")
    }
    }
    return<>
    <ToastContainer/>
     <form onSubmit={submitHandle}>
            <div className="form-row  " style={{height:"300px" , width:"650px", marginLeft:"300px", marginTop:"200px", justifyContent:"center",alignItems:"center"}}>
                <div className="col-auto form-control" style={{marginLeft:"10px"}}>
                    <input defaultValue={state.name} onChange={(event)=>setState({...state,name:event.target.value})} type="text" className="form-control mb-2" id="inlineFormInput" placeholder="Enter Your Name" />
                </div>
                <div className="col-auto  form-control" style={{marginLeft:"10px"}}>
                    <input defaultValue={state.email} onChange={(event)=>setState({...state,email:event.target.value})} type="email" className="form-control mb-2" id="inlineFormInput" placeholder="email@gmail.com" />
                </div>
                <div className="col-auto  form-control" style={{marginLeft:"10px"}}>
                    <input defaultValue={state.password} onChange={(event)=>setState({...state, password:event.target.value})} type="text" className="form-control mb-2" id="inlineFormInput" placeholder="password" />
                </div>
              
                    <div className="input-group mb-2 form-control " style={{marginLeft:"10px"}}>
                        <input defaultValue={state.contact} onChange={(event)=>setState({...state,contact:event.target.value})} type="text" className="form-control" id="inlineFormInputGroup" placeholder="Contact" />
                    </div>
         
                <div className="col-auto mb-2 form-control" style={{marginLeft:"10px"}}>
                    <button type="submit" className="btn btn-primary mb-2 ">Submit</button>
                </div>
                <Link to ="/sign-in" className="text-center mt-2"  >Already Have an account</Link>
            </div>
        </form>
    </>
}

export default SignupPage