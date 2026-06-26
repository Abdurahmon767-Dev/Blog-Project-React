import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import big from './images/big.png'
import user from './images/user.png'

const Blog = () => {
  return (
    <section className='Blog'>
        <Navbar />
        <div className="Blog_main">
          <img src={big} alt="" />
          <div className="Blog_main_box">
            <div className="Blog_main_box_user">
              <img src={user} alt="" />
              <div className="andrew">
                <h3>Andrew Jonson</h3>
                <p>Posted on 27th January 2022</p>
              </div>
            </div>
            <h1>Step-by-step guide to choosing great font pairs</h1>
            <h3 className='mr_h3_bt'>Startup (#business, #screen, #life)</h3>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec. Scelerisque viverra mauris in aliquam sem. At risus viverra adipiscing at in tellus. Sociis natoque penatibus et magnis dis parturient montes. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec. Scelerisque viverra mauris in aliquam sem. At risus viverra adipiscing at in tellus. Sociis natoque penatibus et magnis dis parturient montes. Ridiculus mus mauris vitae ultricies leo. Neque egestas congue quisque egestas diam. Risus in hendrerit gravida rutrum quisque non.</p>

          </div>
        </div>
        <Footer />
    </section>
  )
}

export default Blog