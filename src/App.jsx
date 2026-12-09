import { useState } from 'react'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/Layout'
import { Home } from './Pages/Home'
import { Products } from './Pages/Products'
import { Login } from './Pages/Login'
import { useContext } from 'react'
import { UserContext } from './context/UserContext'
import { AddProduct } from './components/AddProduct'

function App() {
  const [count, setCount] = useState(0)


  const myRouter=createBrowserRouter([{
  path:'/',
  element:<Layout/>,
  children:[
    {index:true,element:<Home/>},
    {path:'products',element:<Products/>},
    {path:'products/:categId',element:<Products/>},
    {path:'login',element:<Login/>},
    {path:'AddProduct' , element:<AddProduct/>}
  ]
}])

  return (
      <RouterProvider router={myRouter}/>
  )
}

export default App
