import { useLocation } from "react-router-dom"

function BuyNow() {
    const location = useLocation()
    let product = location.state?.params?.product ?? {};


    return <>

        <div className="row mt-5">
            <div className="col-md-6 mt-5">
                <div className="bg-danger" style={{boxShadow:"10px 10px 10px 10px grey"}}>
                    <img src={product?.thumbnail}></img>
                </div>
            </div>
            <div className="col-md-6 mt-5">
                <div className="ml-3" style={{boxShadow:"10px 10px 10px 10px grey"}}  >
                    <h3>{product?.title}</h3>
                    <p>Item price : <b className="text-success">{product?.price}</b></p>
                    <p >SGST(9%): <b>{((product?.price * 9) / 100).toFixed(2)}</b></p>
                    <p>CGST(9%): <b>{((product?.price * 9) / 100).toFixed(2)}</b></p>
                    <p>Total Amount : <b>{((product?.price +(product?.price * 18)/100)).toFixed(2)}</b></p>
                    <div>
                        <input placeholder="Enter name"></input>
                    </div>
                    <div className="mt-3">
                        <input placeholder="Enter mobile number"></input>
                    </div>
                    <div className="mt-3">
                        <input placeholder="Enter delivery address"></input>
                    </div>
                    <div className="mt-3" >
                        <input type="number"></input>
                    </div>
                    <div className="mt-3">
                        <button className="btn btn-success">place order</button>
                    </div>



                    {/* <p>{product?.description}</p> */}
                    {/* <p>{product?.price}</p> */}
                    {/* <p>{product?.}</p> */}
                </div>
            </div>

        </div>
    </>
}

export default BuyNow