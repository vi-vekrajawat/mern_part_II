import axios from "axios"
import { useState } from "react"
import Backend from "./Backend"
import { Link, useNavigate } from "react-router-dom"
import { isDisabled } from "@testing-library/user-event/dist/utils"
import BackendAxios from "./BackendAxios"

function UserSign() {
    const navigate = useNavigate()
    const [signinData, setSignInData] = useState({
        email: "",
        password: ""
    })

    const isDisabled = !signinData.email || !signinData.password
    const handleSignIn = async (event) => {
        try{
        event.preventDefault()
        const response = await axios.post(Backend.SIGN_IN, signinData)
        localStorage.setItem("token", response.data.token);
        console.log(response)
        setSignInData({
            email: "",
            password: ""
        })
        alert("sign in successfully")
        navigate('/student-portal')
    }
catch(err){
    window.alert("Something is not valid")
}
    }
    
    return <>
        <div style={{marginLeft:"450px",marginTop:"150px"}}>
            <div >

                <form action="" className="form" onSubmit={handleSignIn}>
                    <div>
                        <div  className="col-md-4">
                            <div className="mt-2">
                                <input onChange={(event) => setSignInData({ ...signinData, email: event.target.value })} className="form-control" type="text" placeholder="Enter Email" />
                            </div>
                            <div className="mt-2">
                                <input onChange={(event) => setSignInData({ ...signinData, password: event.target.value })} type="text" className="form-control" placeholder="Enter Password" />
                            </div>
                            <div className="mt-2">
                                <button disabled={isDisabled} className="btn btn-primary form-control">Sign In</button>
                                <Link to={'/'} style={{marginLeft:"45px"}}>Don't have an account</Link>
                            </div>
                        </div>
                    </div>
                </form>

            </div>
        </div>
    </>
}

export default UserSign