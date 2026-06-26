import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

const Register = () => {
  return (
    <div className="Register">
      <Navbar />
      <div className="Register_main">
        <h1>Register</h1>
        <div className="Register_input">
          <input type="text" placeholder='Firstname' />
          <input type="text" placeholder='Lastname' />
          <input type="text"placeholder='Username' />
          <input type="text"placeholder='Password' />
          <input type="text"placeholder='Confirm password' />
          <button>Register</button>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Register