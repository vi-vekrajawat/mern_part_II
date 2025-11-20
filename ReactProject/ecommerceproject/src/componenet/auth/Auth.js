// import { Children } from "react";
import { Navigate } from "react-router-dom";

export const isExist = () =>{
    return !!sessionStorage.getItem("current-user")
}

function Auth(){
    if(isExist())
        return children
    return <Navigate to="/sign-in"/>
}

export default Auth