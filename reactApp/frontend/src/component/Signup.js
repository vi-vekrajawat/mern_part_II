// import { useState } from "react"
// import axios from "axios"
// export default function Signup(){
//     const [state,setState] = useState({
//         name:"",
//         password:"",
//         contact:"",
//         bio:""
//     })

//     const handleLogin = async(e)=>{
//         try {
//             e.preventDefault()
//             const res = await axios.post(`http://localhost:3000/api/signup`,state)
//             alert("success")
//         } catch (error) {
//             alert("Something is error")
//             console.log(error)
//         }
//     }
//     return<>
//     <div>
//         <form action="" onSubmit={handleLogin}>
//             <div>
//                 <input type="text"  onChange={(event)=>setState({...state,name:event.target.value})} placeholder="Enter Name" />
//             </div>
//             <div>
//                 <input type="text" onChange={(event)=>setState({...state,password:event.target.value})} placeholder="Enter Password" />
//             </div>
//             <div>
//                 <input type="text" onChange={(event)=>setState({...state,contact:event.target.value})} placeholder="Enter Contact" />
//             </div>
//             <div>
//                 <input type="text" onChange={(event)=>setState({...state,bio:event.target.value})} placeholder="Enter Bio" />
//             </div>
//             <div>
//                 <button>SignUp</button>
//             </div>
//         </form>
//     </div>
//     </>
// }


import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [state, setState] = useState({
    name: "",
    password: "",
    contact: "",
    bio: ""
  });

  const [errors, setErrors] = useState({
    name: "",
    password: "",
    contact: "",
    bio: ""
  });

  // Pure validators that return an error message (or empty string)
  const validateNameMsg = (value) =>
    value.trim().length < 3 ? "Name must be at least 3 characters" : "";

  const validatePasswordMsg = (value) =>
    value.length < 6 ? "Password must be at least 6 characters" : "";

  const validateContactMsg = (value) => {
    const digits = value.replace(/\D/g, ""); // ignore non-digits
    return !/^\d{10}$/.test(digits) ? "Contact must be 10 digits" : "";
  };

  const validateBioMsg = (value) =>
    value.length > 200 ? "Bio cannot exceed 200 characters" : "";

  // generic change handler for controlled inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  // onKeyUp handlers update errors immediately (user releases a key)
  const onKeyUpValidate = (field, value) => {
    let msg = "";
    if (field === "name") msg = validateNameMsg(value);
    if (field === "password") msg = validatePasswordMsg(value);
    if (field === "contact") msg = validateContactMsg(value);
    if (field === "bio") msg = validateBioMsg(value);

    setErrors((prev) => ({ ...prev, [field]: msg }));
  };

  // final synchronous validation before submit
  const getAllValidation = (vals) => {
    return {
      name: validateNameMsg(vals.name),
      password: validatePasswordMsg(vals.password),
      contact: validateContactMsg(vals.contact),
      bio: validateBioMsg(vals.bio)
    };
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    // run all validators synchronously and set errors state
    const validation = getAllValidation(state);
    setErrors(validation);

    // if any error exists, stop submit
    if (Object.values(validation).some((msg) => msg)) {
      alert("Please fix validation errors before submitting.");
      return;
    }

    try {
      await axios.post("http://localhost:3000/api/signup", state);
      alert("Signup successful");
      setState({ name: "", password: "", contact: "", bio: "" });
      setErrors({ name: "", password: "", contact: "", bio: "" });
    } catch (err) {
      console.error("Signup error:", err);
      alert("Something went wrong");
    }
  };

  const isFormValid =
    !Object.values(errors).some(Boolean) && state.name && state.password;

  return (
    <div>
      <form onSubmit={handleSignup} noValidate>
        <div>
          <input
            name="name"
            type="text"
            value={state.name}
            placeholder="Enter Name"
            onChange={handleChange}
            onKeyUp={(e) => onKeyUpValidate("name", e.target.value)}
          />
          {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
        </div>

        <div>
          <input
            name="password"
            type="password"
            value={state.password}
            placeholder="Enter Password"
            onChange={handleChange}
            onKeyUp={(e) => onKeyUpValidate("password", e.target.value)}
          />
          {errors.password && (
            <div style={{ color: "red" }}>{errors.password}</div>
          )}
        </div>

        <div>
          <input
            name="contact"
            type="tel"
            value={state.contact}
            placeholder="Enter Contact"
            onChange={handleChange}
            onKeyUp={(e) => onKeyUpValidate("contact", e.target.value)}
          />
          {errors.contact && (
            <div style={{ color: "red" }}>{errors.contact}</div>
          )}
        </div>

        <div>
          <input
            name="bio"
            type="text"
            value={state.bio}
            placeholder="Enter Bio"
            onChange={handleChange}
            onKeyUp={(e) => onKeyUpValidate("bio", e.target.value)}
          />
          {errors.bio && <div style={{ color: "red" }}>{errors.bio}</div>}
        </div>

        <div>
          <button type="submit" disabled={!isFormValid}>
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
}
