import React, { useContext, useState } from 'react'
import {NavLink} from "react-router-dom";
import { UserContext } from '../contexts/UserContext';
import { ThemeContext } from '../contexts/ThemeContext';
import { CiLight } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";

const NavBar = () => {
  const {user} = useContext(UserContext);
  const {setUser} = useContext(UserContext);
  const[input,setInput] = useState("");
  const {theme} = useContext(ThemeContext);
  const {setTheme} = useContext(ThemeContext);

  function handleUser(){
    setUser({user:input});
  }
  
  function handleTheme(){
    setTheme(theme=="light" ? "dark" : "light");
  }
  return (
    <nav style={{display:"flex" , flexDirection:"row",justifyContent:"space-around"}}>
      <p> hi :{user.user}</p>
      <input value={input} onChange={(e)=>setInput(e.target.value)}></input>
      <button onClick={()=>handleUser()}>update</button>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/login">Login</NavLink>
      <NavLink to="/signup">Signup</NavLink>
      {theme == "light" ? <CiLight onClick={handleTheme} size={20} color="blue" /> : <MdDarkMode onClick={handleTheme}/>}
    </nav>
  )
}

export default NavBar;
