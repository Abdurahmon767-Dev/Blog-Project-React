import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home'
import Blog from './Blog'
import Category from './Category'
import All from './All'
import About from './About'
import Register from './Register'
import Login from './Login'
import Account from './Account'
import MyPost from './MyPost'
import { BrowserRouter, Route, Routes } from 'react-router-dom' 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Blog' element={<Blog />} />
        <Route path='/Category' element={<Category />} />
        <Route path='/All' element={<All />} />
        <Route path='/About' element={<About />} />
        <Route path='/Register' element={<Register />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/Account' element={<Account />} />
        <Route path='/MyPost' element={<MyPost />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
