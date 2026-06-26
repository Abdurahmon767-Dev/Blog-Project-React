import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="container">
            <Navbar />
            <main>
                <h3>Posted on <span>startup</span></h3>
                <h1>Step-by-step guide to choosing <br /> great font pairs</h1>
                <p>By <span>James West</span>  |  May 23, 2022 </p>
                <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu <br /> fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
                <button>{"Read More >"}</button>
            </main>
            <div className="Popular_blogs">
                <h1>Popular blogs</h1>
                <div className="Popular_blogs_cards">
                    <div className="Popular_blogs_cards_card">
                        <div className="Popular_blogs_cards_card_img Popular_blogs_cards_card_img1"></div>
                        <div className="Popular_blogs_cards_card_bottom">
                            <p>By <span>John Doe</span>   l   Aug 23, 2021 </p>
                            <h1>A UX Case Study Creating a Studious Environment for Students: </h1>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
                        </div>
                    </div>
                    <div className="Popular_blogs_cards_card">
                        <div className="Popular_blogs_cards_card_img Popular_blogs_cards_card_img2"></div>
                        <div className="Popular_blogs_cards_card_bottom">
                            <p>By <span>John Doe</span>   l   Aug 23, 2021 </p>
                            <h1>A UX Case Study Creating a Studious Environment for Students: </h1>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
                        </div>
                    </div>
                    <div className="Popular_blogs_cards_card">
                        <div className="Popular_blogs_cards_card_img Popular_blogs_cards_card_img3"></div>
                        <div className="Popular_blogs_cards_card_bottom">
                            <p>By <span>John Doe</span>   l   Aug 23, 2021 </p>
                            <h1>A UX Case Study Creating a Studious Environment for Students: </h1>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
                        </div>
                    </div>
                </div>
            </div>
            <section className="Catagory">
                <h1>Choose A Catagory</h1>
                <div className="Catagory_cards">
                    <div className="Catagory_cards_card">
                        <div className="Catagory_cards_card_img1"></div>
                        <h3>Business</h3>
                        <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
                    </div>
                    <div className="Catagory_cards_card">
                        <div className="Catagory_cards_card_img2"></div>
                        <h3>Startup</h3>
                        <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
                    </div>
                    <div className="Catagory_cards_card">
                        <div className="Catagory_cards_card_img3"></div>
                        <h3>Economy</h3>
                        <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
                    </div>
                    <div className="Catagory_cards_card">
                        <div className="Catagory_cards_card_img4"></div>
                        <h3>Technology</h3>
                        <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    )
}




export default Home