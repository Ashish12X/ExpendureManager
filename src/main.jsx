import { HashRouter } from "react-router-dom";
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx'
import Expendure from './pages/Expendure.jsx'

let AllRouter=createBrowserRouter(
  [
    {path:'/', element:<App page={<Home/>}/>},
    {path:'expendure', element:<App page={<Expendure/>}/>},
  ]
)


createRoot(document.getElementById('root')).render(
  <HashRouter>
    <App />
  </HashRouter>
)
