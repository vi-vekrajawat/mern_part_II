import { useEffect, useState } from "react"
import {useDispatch, useSelector} from "react-redux"
import { setUserData } from "../redux/Slice"
import axios from "axios"
import Info from "./Info"

function Home(){

    const dispatch = useDispatch()
    const [sign,setSignUp] = useState(false)
    const [log,setLog] = useState(false)
    const [data,setData] = useState(false)

    // const user = useSelector((state)=>state.userSlice.userInfo)
    const [info,setInfo] = useState({
        name:"",
        email:"",
        password:""
    })
    const [login,setLogin] = useState({
        email:"",
        password:""
    })
    const handleSign = async()=>{
        try {
            const res = await axios.post(`http://localhost:3000/user/sing-up`,info)
            alert("user created")
        } catch (error) {
            console.log(error)
        }
    }

    const handleLogin = async(e)=>{
        try {
            e.preventDefault()
            const res = await axios.post(`http://localhost:3000/user/login`,login) 
            console.log(res)
            // if(res.)
            if(res.data.success){
            dispatch(setUserData(res.data.finded,res.data.token ))
            console.log(login)
            window.alert("Login successfully")}
            else{
                window.alert("User not Exist ! Please Sign-Up First")
            }

            
        } catch (error) {
            console.log(error)
        }
    }
    return<>

<div className="d-flex justify-content-around">
    <div>
<button className="btn btn-info" onClick={()=>{setSignUp(true);setLog(false);setData(false)}}>SignUp</button>
    </div>
    <div>
<button className="btn btn-success" onClick={()=>{setLog(true);setSignUp(false);setData(true)}}>Login</button>
    </div>
</div>

{sign &&
<div className="container">
    <form action="" onSubmit={handleSign} className="form">
        <div className="col mt-3">
            <input className="form-control" onChange={(event)=> setInfo({...info,name:event.target.value})} type="text" placeholder="Enter Name" />
        </div>
        <div className="col mt-3">
            <input className="form-control" onChange={(event)=> setInfo({...info,email:event.target.value})} type="email" placeholder="Enter Email"   />
        </div>
        <div className="col mt-3">
            <input className="form-control" onChange={(event)=> setInfo({...info,password:event.target.value})} type="password" placeholder="Enter Password"  />
        </div>
        <div className="mt-3">
            <button className="btn btn-success form-control">
                Create User
            </button>
        </div>
    </form>
</div>
}

{log &&
<div className="container">
    <form action="" className="form" onSubmit={handleLogin}>
        <div>
            <input className="mt-3 form-control" type="email" onChange={(event)=>setLogin({...login,email:event.target.value})} placeholder="Enter Email"  />
        </div>
        <div>
            <input type="password" className="mt-3 form-control" onChange={(event)=>setLogin({...login,password:event.target.value})} placeholder="Enter Password" />
        </div>
        <div>
            <button className="form-control mt-3 btn btn-success">Login</button>
        </div>
    </form>
</div>
}

{data && 
  <Info></Info>

}
    </>

}

export default Home

