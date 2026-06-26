import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import birlik from './images/birlik.png'
import started from './images/started.png'

const About = () => {
    return (
        <div className="About">
            <Navbar />
            <div className="About_main">
                <div className="About_main_our">
                    <div className="About_main_our_box">
                        <h3>Our mision</h3>
                        <h2>Creating valuable content for creatives all around the world</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec. Scelerisque viverra mauris in aliquam sem. At risus viverra adipiscing at in tellus.</p>

                    </div>
                    <div className="About_main_our_box">
                        <h3>Our Vision</h3>
                        <h2>A platform that empowers individuals to improve</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec. Scelerisque viverra mauris in aliquam sem. At risus viverra adipiscing at in tellus.</p>
                    </div>
                </div>
                <div className="About_main_team">
                <div className="About_main_team_box">
                    <h2>Our team of creatives</h2>
                    <h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.</p>

                </div>
                <div className="About_main_team_box_img">
                    <img src={birlik} alt="" />
                </div>
                </div>
                
                <div className="About_main_team">
                
                <div className="About_main_team_box_img">
                    <img src={started} alt="" id='started' />
                </div>
                <div className="About_main_team_box">
                    <h2>Why we started this Blog</h2>
                    <h3>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat.</p>

                </div>
                </div>

            </div>
            <Footer />
        </div>
    )
}

export default About