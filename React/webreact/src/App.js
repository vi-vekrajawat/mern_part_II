import { Component } from "react";
import Card from "./component/Card";
import First from "./component/assignment/First";
import Assign1 from "./component/class-component/Assign1";
import Assign2 from "./component/class-component/Assign2";
import Assign3 from "./component/class-component/Assign3";
import StudentManage from "./component/StudentManage";
class App extends Component {
 
  render() {
    return <>
 
      {/* Create Multiple Component and Showing in App Component */}
      <Assign1/>
      <Assign2/> 
      {/* Create Multiple Component and Show into another.  */}
      <Assign3/>
      <StudentManage/>
    </>
  }
}

export default App;
