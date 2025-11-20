import { Component } from "react"

class Assign1 extends Component{
    render(){
    let que = "Show Object and Array in JSX."
    const arr = [3,45,56,7,8,8]
    const obj = [
        {
            "name":"vivek",
            "age":"34",
            "work":"Fill Stack Developer"
        },
        {
            "name":"annant",
            "age":"23",
            "work":"MERN Developer"
        }
    ]
   
        return<>
        <h6>Question : {que}</h6>
        <p>
            Here is your Array : 
            {arr.map((element,index)=>{return element+" "})}
        </p>
        <p>here is your object : {obj.map((data,index)=>{return <p key={index}>{data.name+" "}
            {data.age+" "}
            {data.work+" "}
        </p>})}</p>
 <hr className="bg-danger"></hr>
        </>
    }
}

export default Assign1