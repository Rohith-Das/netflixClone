import React, { useState } from "react";
import "./Login.css";
import logo from "../../../assets/netflix-4.svg";
import { login,signup } from "../../../firebase";


const Login = () => {
  const [signState, setSingState] = useState("Sign In");

  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const[password ,setPassword ]=useState("")

  //user authentication
  const user_auth=async(event)=>{
    event.preventDefault();
    if(signState=== "Sign In"){
      await login(email,password)
    }else{
      await signup(name,email,password)
    }
  }


  return (
    <div className="login">
      <img src={logo} alt="" className="login-logo" />
      <div className="login-form">
        <h1>{signState}</h1>
        <form>
          {signState === "Sign Up" ? (
            <input type="text" value={name} onChange={(e)=>setName(e.target.value)}  placeholder="Your name" />
          ) : (
            <></>
          )}

          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Your email" />
          <input type="password"  value={password} onChange={(e)=>setPassword(e.target.value)} name="" id="" placeholder="password" />
          <button onClick={user_auth} type="submit">{signState}</button>
          <div className="form-help">
            <div className="remember">
            <input type="checkbox" id="remember-me-checkbox" />
<label htmlFor="remember-me-checkbox">Remember Me</label>
            </div>
            <p>Need Help ?</p>
          </div>
        </form>

        <div className="fom-switch">
          {signState === "Sign In" ? (
            <p>
              New To netflix ?<span onClick={()=>{setSingState("Sign Up")}}>Sign Up Now</span>
            </p>
          ) : (
            <p>
              Already have account ?<span onClick={()=>{setSingState("Sign In")}}>Sign In Now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
