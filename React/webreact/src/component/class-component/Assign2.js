import { Component } from "react";

class Assign2 extends Component {
    render() {
    let que = " Show variables in JSX."
        const name = "vivek singh"
    const string = "how are you are fine aare you doint very "
        return <>
            <h6>It is the Assign2</h6>
            <p>Question : {que}</p>
            <p>Here is your paragraph : {name}</p>
            <p>Here is your name : {string}</p>
             <hr className="bg-danger"></hr>
        </>
    }

}

export default Assign2