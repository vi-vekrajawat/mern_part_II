import { Component } from "react";
import "./First.css"
function First(props){
    return <>
    <div className="vivek">Hello this is first react aap</div>
    <h1>My Name is : {props.FirstInfo.name}</h1>
    <h1>My Age is : {props.FirstInfo.age}</h1>


    <ol>
        <li>
            hiiiii
        </li>
        <li>
            rajawat
        </li>
        <li>
            kaise
        </li>
        <li>
            singh
        </li>
        <li>
            vivek
        </li>
        
    </ol>
    </>
}
export default First;