import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Signup(props) 
{
    const navigate = useNavigate();
    const users = props.users;
    const setUsers = props.setUsers;

    const [eusername, setEusername] = useState("");
    const [epassword, setEpassword] = useState("");

     function handleUinput(evt) {
    setEusername(evt.target.value);
  }

  function handlePinput(evt) {
    setEpassword(evt.target.value);
  }

  function addUser()
  {
    setUsers(function (prevUsers) {
      return [
        ...prevUsers,
        { username: eusername.trim(), password: epassword.trim() },
      ];
    });
    navigate("/");
  }

  return (
    <div className="bg-black p-10">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        <h1 className="text-3xl font-medium">Hey Hi</h1>
        <p>I help you manage your activities after you login :) </p>
        <div className="flex flex-col gap-2 my-2">
          <input
            type="text"
            name="signup-username"
            className="w-52 border-black p-1 bg-transparent border rounded-md"
            placeholder="Username"
            value={eusername}
            onChange={handleUinput}
            autoComplete="off"
          />

          <input
            type="password"
            name="signup-password"
            className="w-52 border-black p-1 bg-transparent border rounded-md"
            placeholder="Password"
            value={epassword}
            onChange={handlePinput}
            autoComplete="new-password"
          />

          <input
            type="password"
            name="signup-confirm-password"
            className="w-52 border-black p-1 bg-transparent border rounded-md"
            placeholder="Confirm Password"
            autoComplete="new-password"
          />

          <button className="bg-yellow-500 w-24 p-1 rounded-md" onClick={addUser}>
            Sign Up 
          </button>
          <p>
            Already have an account? <Link to="/" className="underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
