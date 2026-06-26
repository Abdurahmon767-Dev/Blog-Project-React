import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const Login = () => {
  return (
    <div className="Login">
        <Navbar />
        <section className="Login_main">
            <h1>Login</h1>
            <div className="Login_main_input">
                <input type="text" placeholder='Username' />
                <input type="text" placeholder='Password' />
                <button>Login</button>
            </div>
        </section>
        <Footer />
    </div>
  )
}

export default Login