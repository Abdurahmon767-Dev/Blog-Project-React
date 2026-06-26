import React from 'react'
import icons from "./images/icons.png"

const Footer = () => {
  return (
    <footer>
        <div className="futer">
            <p>Finstreet 118 2561 Fintown <br />Hello@finsweet.com  020 7993 2905</p>
        </div>
        <img src={icons} alt="" />
    </footer>
  )
}

export default Footer