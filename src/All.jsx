import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import card1 from './images/Card1.png'
import card2 from './images/Card2.png'
import card3 from './images/Card3.png'
import card4 from './images/Card4.png'

const All = () => {
    return (
        <div className="All">
            <Navbar />
            <div className="All_main">
                <input type="text" placeholder='Search...' />
                <h1>All posts</h1>
                <div className="All_main_cards">
                    <div className="All_main_cards_card">
                        <img src={card1} alt="" />
                        <div className="All_main_cards_card_text">
                            <h3>Startup</h3>
                            <h2>Design tips for designers that cover everything you need</h2>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>

                        </div>
                    </div>
                    <div className="All_main_cards_card">
                        <img src={card2} alt="" />
                        <div className="All_main_cards_card_text">
                            <h3>BUSINESS</h3>
                            <h2>Design tips for designers that cover everything you need</h2>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>

                        </div>
                    </div>
                    <div className="All_main_cards_card">
                        <img src={card3} alt="" />
                        <div className="All_main_cards_card_text">
                            <h3>BUSINESS</h3>
                            <h2>Logo design trends to avoid in 2022</h2>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>

                        </div>
                    </div>
                    <div className="All_main_cards_card">
                        <img src={card4} alt="" className='card4' />
                        <div className="All_main_cards_card_text">
                            <h3>TECHNOLOGY</h3>
                            <h2>8 Figma design systems you can download for free today</h2>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>

                        </div>
                    </div>
                    <div className="All_main_cards_card">
                        <img src={card1} alt="" className='card4' />
                        <div className="All_main_cards_card_text">
                            <h3>ECONOMY</h3>
                            <h2>Font sizes in UI design: The complete guide to follow</h2>
                            <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>

                        </div>
                    </div>
                </div>
                <p className='prev'>{'< Prev 1 2 ... 10 Next >'}</p>
            </div>
            <Footer />
        </div>
    )
}

export default All