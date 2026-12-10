import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/Layout'
import { Home } from './Pages/Home'
import { Products } from './Pages/Products'
import { Login } from './Pages/Login'
import { AddProduct } from './components/AddProduct'
import { ProtectedRoute } from './components/ProtectedRoute'

function App() {
  const myRouter=createBrowserRouter([{
  path:'/',
  element:<Layout/>,
  children:[
    {index:true,element:<Home/>},
    {path:'products',element:<Products/>},
    {path:'products/:categId',element:<Products/>},
    {path:'login',element:<Login/>},
    {
      element:<ProtectedRoute/>,
      children:[
        {path:'AddProduct',element:<AddProduct/>}
      ]
    }
  ]
}])

  return (
      <RouterProvider router={myRouter}/>
  )
}

export default App
