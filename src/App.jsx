import React from 'react'
import NavBar from './components/NavBar.jsx'
import { RouterProvider } from 'react-router-dom'
import { router } from './routes/router.jsx'

const App = () => {
  return (
    <RouterProvider router={router}>
    <div>
      <NavBar></NavBar>
    </div>
    </RouterProvider>
  )
}

export default App
