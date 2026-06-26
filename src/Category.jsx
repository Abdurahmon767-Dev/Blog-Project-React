import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import card from './images/Card1.png'

const Category = () => {
  return (
    <section className='CATEGORY'>
      <Navbar />
      <div className="Busigness">
        <h1>Business</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
        <p>{"Blog > Business"}</p>
      </div>
      <div className="category_main">
        <input type="text" placeholder='Searching ...' />
        <div className="category_main_cards">
          <div className="category_main_cards_card">
            <img src={card} alt="" />
            <div className="category_main_cards_card_text">
            <h3>Business</h3>
            <h2>Top 6 free website mockup tools 2022</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec.</p>

            </div>
          </div>
          <div className="category_main_cards_card">
            <img src={card} alt="" />
            <div className="category_main_cards_card_text">
            <h3>Business</h3>
            <h2>Step-by-step guide to choosing great font pairs</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec.</p>

            </div>
          </div>
          <div className="category_main_cards_card">
            <img src={card} alt="" />
            <div className="category_main_cards_card_text">
            <h3>Business</h3>
            <h2>Ten free foogle fonts that you should use</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec.</p>

            </div>
          </div>
          <div className="category_main_cards_card">
            <img src={card} alt="" />
            <div className="category_main_cards_card_text">
            <h3>Business</h3>
            <h2>What did I learn from doing 50+ design sprints?</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Non blandit massa enim nec.</p>

            </div>
          </div>
        </div>
        <p className='prev'>{'< Prev 1 2 ... 10 Next >'}</p>
      </div>
    <Footer />
    </section>
  )
}

export default Category