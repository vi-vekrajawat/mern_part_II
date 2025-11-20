import { Component } from "react";
import Data from "../Data"
import "./Style.css"
class Card extends Component{
     constructor() {
    super();
    this.state = {
      productList: Data
    }
  }
  render(){
    return <>
    <div className="firstdiv">
        {
          this.state.productList.map((item, index) => {
            return <div className="secondDiv">
              <img src={item.thumbnail}></img>
              <h6>{item.title}</h6>
              <p>{item.price}Rs.</p>
              <button>Buy Now </button>
            </div>


          })
        }
      </div>

    </>
  }
}

export default Card