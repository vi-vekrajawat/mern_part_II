import axios from "axios"
import { useState } from "react"
import Backend from "./Backend"
import { Link, useNavigate } from "react-router-dom"
import BackendAxios from "./BackendAxios"
import { useFormik } from "formik"

function UserSignup() {
    const navigate = useNavigate()
    const [signupData,setSignupData] = useState({
        name:"",
        email:"",
        password:""
    })

    const signUpData = async(event) =>{
        try{
        event.preventDefault()
     const response = await axios.post(Backend.SUGN_UP,signupData)   
     console.log(response)
     setSignupData({
        name:"",
        email:"",
        password:""
     })
     alert("sign in successfully")
     navigate('/sign-in')
    }
    catch(err){
        window.alert("Somthing went wrong")
    }
    }

    const formik = useFormik({
        initialValues: { name: "", email: "", password: "" },
        validate: values => {
            const errors = {}
            if (!values.name) errors.name = "Name Required*"
            if (!values.email) errors.email = "Email is Required"
            if (!values.password) errors.password = "Password is required"
            return errors
        },
         onSubmit : async(values) => {
            try {
                const response = await axios.post(Backend.SUGN_UP, values)
                console.log(response)
                alert("signup success")
            } catch (error) {
                alert(error)
            }
        }

    })


    return <>
  <div style={{marginLeft:"400px" , marginTop:'150px'}}>
        <div >
            <h3 style={{marginLeft:"128px"}}>Singn up</h3>

    <form action="" className="form" onSubmit={signUpData}>
    <div >
        <div className="col-md-6" >
            <div className="mt-2">
                <input onChange={(event)=>setSignupData({...signupData,name:event.target.value})} className="form-control" type="text" placeholder="Enter you name" />
            </div>
            <div className="mt-2">
                <input onChange={(event)=>setSignupData({...signupData,email:event.target.value})} className="form-control" type="text " placeholder="Enter your email" />
            </div>
            <div className="mt-2">
                <input onChange={(event)=>setSignupData({...signupData,password:event.target.value})} className="form-control" type="text" placeholder="Enter  your password" name="" id="" />
            </div>
            <div className="mt-2">
                <button className="btn btn-primary form-control">Create</button>
                <Link to={'/sign-in'} style={{marginLeft:"130px"}}>Already have an account</Link>
            </div>
        </div>
    </div>
    </form>

        </div>
    </div> 

        <div>
            <div>
                <h2>SignUp Page</h2>
            </div>
            <div>
                <form action="" onSubmit={formik.handleSubmit}>
                    <div>
                        <input type="text" placeholder="Enter name" value={formik.values.name} onChange={formik.handleChange} />
                    </div>
                    <div>
                        <input type="text" placeholder="Enter email" value={formik.values.email} onChange={formik.handleChange} />
                    </div>
                    <div>
                        <input type="text" placeholder="Enter password" value={formik.values.password} onChange={formik.handleChange} />
                    </div>
                    <div>
                        <button type="Submit">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    </>
}

export default UserSignup

// import * as React from "react"
// import Button from "@mui/material/Button"
// import Box from "@mui/material/Box"
// import { createTheme, ThemeProvider } from '@mui/material/styles';


// export default function UserSignUp() {
    
// const theme = createTheme({
//   palette: {
//     primary: { main: '#1976d2' },
//     secondary: { main: '#9c27b0' },
//   },
// });
//     return <>
//      <ThemeProvider theme={theme}>
//       <Button variant="contained" color="secondary">Custom Theme</Button>
//     </ThemeProvider>
//         <Button variant="outlined" color="primary" style={{ marginLeft: "30px" }}>
//             Hlo
//         </Button>

//         <Box sx={{display:"flex",gap:100}}>
//             <Button variant="contained" color="secondary">
//                 First
//             </Button>
//             <Button variant="contained">
//                 Second
//             </Button>
//         </Box>
//     </>
// }



// import axios from "axios";
// import { useFormik } from "formik";
// import Backend from "./Backend";

// function UserSignup() {
//   const formik = useFormik({
//     initialValues: { name: "", email: "", password: "" },
//     validate: values => {
//       const errors = {};
//       if (!values.name) errors.name = "Name Required*";
//       if (!values.email) errors.email = "Email is Required";
//       if (!values.password) errors.password = "Password is required";
//       return errors;
//     },
//     onSubmit: async values => {
//       try {
//         const response = await axios.post(Backend.SUGN_UP, values);
//         console.log(response);
//         alert("signup success");
//       } catch (error) {
//         alert("Something went wrong");
//         console.error(error);
//       }
//     }
//   });

//   return (
//     <div>
//       <h2>SignUp Page</h2>
//       <form onSubmit={formik.handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Enter name"
//           value={formik.values.name}
//           onChange={formik.handleChange}
//           onBlur={formik.handleBlur}
//         />
//         {formik.touched.name && formik.errors.name && <div style={{color:"red"}}>{formik.errors.name}</div>}

//         <input
//           type="text"
//           name="email"
//           placeholder="Enter email"
//           value={formik.values.email}
//           onChange={formik.handleChange}
//           onBlur={formik.handleBlur}
//         />
//         {formik.touched.email && formik.errors.email && <div>{formik.errors.email}</div>}

//         <input
//           type="password"
//           name="password"
//           placeholder="Enter password"
//           value={formik.values.password}
//           onChange={formik.handleChange}
//           onBlur={formik.handleBlur}
//         />
//         {formik.touched.password && formik.errors.password && <div>{formik.errors.password}</div>}

//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// }

// export default UserSignup;
