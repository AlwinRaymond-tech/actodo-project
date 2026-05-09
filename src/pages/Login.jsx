  import React, { useState } from "react";
  import { Link, useNavigate } from "react-router-dom";
  function Login(props) {
  const [eusername, setEusername] = useState("");
  const [epassword, setEpassword] = useState("");
  const navigate = useNavigate();
  const [ruser, setruser] = useState(true);
  const  users = props.users;
 

  function handleUinput(evt) {
    setEusername(evt.target.value);
  }

  function handlePinput(evt) {
    setEpassword(evt.target.value);
  }

  function checkuser() 
  {

    const foundUser = users.some(function (item) {
      return item.username === eusername.trim() && item.password === epassword.trim();
    });

    if (foundUser) {
      console.log("Login Successful");
      navigate("/landing", {state: {user: eusername}})
      setruser(true);
    } else {
      console.log("Login Failed");
      setruser(false);
    }
  }

  return (
    <div className="bg-black p-10">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        <h1 className="text-3xl font-medium">Hey Hi</h1>
        {ruser? <p>I help you manage your activities after you login :) </p>:<p className="text-red-500">"Please Signup before login"</p>}
       
        <div className="flex flex-col gap-2 my-2">
          <input
            type="text"
            name="login-username"
            className="w-52 border-black p-1 bg-transparent border rounded-md"
            placeholder="Username"
            value={eusername}
            onChange={handleUinput}
            autoComplete="off"
          />

          <input
            type="password"
            name="login-password"
            className="w-52 border-black p-1 bg-transparent border rounded-md"
            placeholder="Password"
            value={epassword}
            onChange={handlePinput}
            autoComplete="new-password"
          />

          <button
            className="bg-teal-500 w-24 p-1 rounded-md"
            onClick={checkuser}
          >
            Login
          </button>
          <p>
            Dont't have an account?{" "}
            <Link to="/signup" className="underline">
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
