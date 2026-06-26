import React from 'react'
import { Link } from 'react-router-dom'
import Footer from './Footer'

const Account = () => {
  return (
    <div className="Account">
        <nav>
      <h1 className='color_nav'>My blogs</h1>
      <div className="nav">
        <ul>
          <li>
            <Link to={"/"}>
              <p>Home</p>
            </Link>
          </li>
          <Link>
            <li>
              <Link to={"/All"}>
                <p>Blog</p>
              </Link>
            </li>
          </Link>
          <li>
            <Link to={"/About"}>
              <p>About Us</p>
            </Link>
          </li>
          <Link to={"/Register"}>
            <li><p>Register</p></li>
          </Link>
        </ul>
        <Link to={"/Login"}>
        <button>Login</button>
        </Link>
      </div>
    </nav>
    <div className="Account_main">
        <h1>Account</h1>
        <div className="Account_main_input">
            <input type="text" placeholder='Abdurahmon' />
            <input type="text" placeholder='Developer' />
            <input type="text" placeholder='AbdurahmonDeveloper' />
            <input type="text" placeholder='Password' />
            <input type="text" placeholder='Confirm password' />
            <button>Save</button>
        </div>
    </div>
    <Footer />
    </div>
  )
}

export default Account