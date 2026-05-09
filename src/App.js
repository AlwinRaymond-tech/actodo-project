import Header from "./components/Header";
import Card from "./components/Card";
import TodoContainer from "./components/TodoContainer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import { useState, useEffect } from "react";

function App()
{
  const [users, setUsers] = useState(function () {
    const savedUsers = localStorage.getItem("users");

    if (savedUsers) {
      return JSON.parse(savedUsers);
    }

    return [
      {
        username: "alwin",
        password: "12345",
      },
    ];
  });

  useEffect(function () {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login users={users} setUsers={setUsers} />}></Route>
          <Route path="/signup" element={<Signup users={users} setUsers={setUsers} />}></Route>
          <Route path="/landing" element={<Landing />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}


export default App;
