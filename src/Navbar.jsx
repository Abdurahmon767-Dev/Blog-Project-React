import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
      <h1>{'{Finsweet'}</h1>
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
  )
}

export default Navbar