import React from 'react'
import "./Main.css"
import { FaPlay } from "react-icons/fa";

function Main() {
    return (
        <div>
            <section className='s1'>
                <div className="s1-text">
                    <h1>Work at the speed <br />
                        of thought</h1>
                    <p>Tools, tutorials, design and innovation experts, all in <br /> one place! The most intuitive way to imagine your <br /> next user experience.</p>
                    <div className="btns">
                        <button className='started'>Get started</button>
                        <button className='watch'><FaPlay /> Watch the Video</button>
                    </div>
                </div>
                <img src="./amico.svg" alt="" />
            </section>
            <section className='s2'>
                <h1>Product  was Built Specifically <br />
                    for You</h1>
                <div className="boxs">
                    <div className="box">
                        <img src="./mishka.svg" alt="" />
                        <h3>First click tests</h3>
                        <p>While most people enjoy <br /> casino gambling,</p>
                    </div>
                    <div className="box">
                        <img src="./usha.svg" alt="" />
                        <h3>First click tests</h3>
                        <p>While most people enjoy <br /> casino gambling,</p>
                    </div>
                    <div className="box">
                        <img src="./like.svg" alt="" />
                        <h3>First click tests</h3>
                        <p>While most people enjoy <br /> casino gambling,</p>
                    </div>
                    <div className="box">
                        <img src="./uhr.svg" alt="" />
                        <h3>First click tests</h3>
                        <p>While most people enjoy <br /> casino gambling,</p>
                    </div>
                </div>
            </section>
            <section className='s3'>
                <h1>Contents Strategies</h1>
                <p>We focus on ergonomics and meeting you where you work. It's only a keystroke away. </p>
                <div className="cards">
                    <div className="card">
                        <img src="./card1.svg" alt="" />
                        <div className="card-text">
                            <span>By Wahid Ari |  03 March 2019</span>
                            <h3>Increasing Prosperity <br /> With Positive Thinking</h3>
                        </div>
                    </div>
                    <div className="card">
                        <img src="./card2.svg" alt="" />
                        <div className="card-text">
                            <span>By Wahid Ari |  03 March 2019</span>
                            <h3>Motivation Is The First <br /> Step To Success</h3>
                        </div>
                    </div>
                    <div className="card">
                        <img src="./card3.svg" alt="" />
                        <div className="card-text">
                            <span>By Wahid Ari |  03 March 2019</span>
                            <h3>Success Steps For Your <br /> Personal Or Business</h3>
                        </div>
                    </div>
                </div>
            </section>
            <section className='s4'>
                <h1>Price Table</h1>
                <p className='s4p'>We offer competitive price</p>
                <div className="boxs2">
                    <div className="box2">
                        <h2>Free</h2>
                        <p>Brief price description</p>
                        <div className="price">
                            <p className='span'>0</p>
                            <div className="price-m"><p className='dollar'>$</p> <p>Per / month</p></div>
                        </div>
                        <div className="grand">
                            <p>Only 2 Operators</p>
                            <p>Notifications</p>
                            <p>Landing Pages</p>
                        </div>
                        <button className='order'>Order Now</button>
                    </div>
                    <div className="box2">
                        <h2>Standard</h2>
                        <p>Brief price description</p>
                        <div className="price">
                            <p className='span'>5</p>
                            <div className="price-m"><p className='dollar'>$</p> <p>Per / month</p></div>
                        </div>
                        <div className="grand">
                            <p>5+ Operators</p>
                            <p>Notifications</p>
                            <p>Landing Pages</p>
                        </div>
                        <button className='order'>Order Now</button>
                    </div>
                    <div className="box2">
                        <h2>Premium</h2>
                        <p>Brief price description</p>
                        <div className="price">
                            <p className='span'>10</p>
                            <div className="price-m"><p className='dollar'>$</p> <p>Per / month</p></div>
                        </div>
                        <div className="grand">
                            <p>10+ Operators</p>
                            <p>Notifications</p>
                            <p>Landing Pages</p>
                        </div>
                        <button className='order'>Order Now</button>
                    </div>
                </div>
            </section>
            <section className='s5'>
                <h1>What Clients Say</h1>
                <p className='s5p'>Problems trying to resolve the conflict between  <br />
                    the two major realms of Classical physics: Newtonian mechanics </p>
                <div className="cards2">
                    <div className="card2">
                        <img src="./stars.svg" alt="" />
                        <p>Product helps you see how many <br />
                            more days you need to work to <br />
                            reach your financial goal.</p>
                        <div className="profile">
                            <img src="./person.svg" alt="" />
                            <div className="person-name">
                                <h3>Wahid Ari</h3>
                                <h4>Designer</h4>
                            </div>
                        </div>
                    </div>
                    <div className="card2">
                        <img src="./stars.svg" alt="" />
                        <p>Product helps you see how many <br />
                            more days you need to work to <br />
                            reach your financial goal.</p>
                        <div className="profile">
                            <img src="./person.svg" alt="" />
                            <div className="person-name">
                                <h3>Wahid Ari</h3>
                                <h4>Designer</h4>
                            </div>
                        </div>
                    </div>
                    <div className="card2">
                        <img src="./stars.svg" alt="" />
                        <p>Product helps you see how many <br />
                            more days you need to work to <br />
                            reach your financial goal.</p>
                        <div className="profile">
                            <img src="./person.svg" alt="" />
                            <div className="person-name">
                                <h3>Wahid Ari</h3>
                                <h4>Designer</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='s6'>
                <div className="hero">
                    <div className="hero-text">
                        <h1>Join 100 Compannies who <br /> boost their business with <br /> Product</h1>
                        <button className='get'>Get This</button>
                    </div>
                    <img src="./hero-img.svg" alt="" />
                </div>
            </section>
        </div>
    )
}

export default Main