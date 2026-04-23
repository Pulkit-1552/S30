import React, { useState } from 'react'
import NavBar from '../components/NavBar'
import SideBar from '../components/SideBar.jsx'
import { Outlet } from 'react-router-dom'
import { UserContext } from '../contexts/UserContext.js'
import { ThemeContext } from '../contexts/ThemeContext.js';
import "../style/App.css";

const AppLayout = () => {
    const [user,setUser] = useState({user:"default"});
    const [theme,setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{theme,setTheme}}>
    <UserContext.Provider value={{user, setUser}}>
    <div className={theme}>
      <NavBar />
      <SideBar/>
      <Outlet/>
    </div>
    </UserContext.Provider>
    </ThemeContext.Provider>
  )
}

export default AppLayout
