import React from 'react'
import './Header.css'

function Header() {
    return (
        <div>
            <header>
                <div className="logo">
                    <img src='./logo.svg' alt="" />
                    <img src='./logo1.svg' alt="" />
                </div>
                <nav>
                    <ul>
                        <li>Product</li>
                        <li>Customers</li>
                        <li>Pricing</li>
                        <li>Resources</li>
                        <button className='sign-in'>Sign In</button>
                        <button className='sign-up'>Sign Up</button>
                        <img src="./mode.svg" alt="" />
                    </ul>
                </nav>

            </header>
        </div>
    )
}

export default Header