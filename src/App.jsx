import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './index.css'
 import Navbar from './Components/Navbar'
 import Home from './Components/Home'
 import Pastes from './Components/Pastes'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import ViewPastes from './Components/ViewPastes'
const router=createBrowserRouter(
  [
    {
      path:'/',
      element:
      <div>
<Navbar/>
<    Home/>
      </div>
    },
    {
      path:"/pastes",
      element: 
      <div>
        <Navbar/>
<Pastes/>
      </div>
    },
    {
      path:"/pastes/:id",
      element:
      <div>
       < Navbar/>
       <ViewPastes/>
      </div>
    }

  ]
)
function App() {
  const [count, setCount] = useState(0)
    

  return (
     <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
