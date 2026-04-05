import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router";
import './index.css'
import App from './App.jsx'
import Products from './component/product/Products.jsx';
const router=createBrowserRouter([
  {
    path:'/',
    Component:App,
    children:[
      {
        path:'products',
        loader:()=>fetch('../public/product.json'),
        Component:Products
      }
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
