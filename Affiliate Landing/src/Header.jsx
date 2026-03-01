import React from 'react'
import logo from './images/logo1.svg'

function Header() {
  return (
    <>
        <nav>
            <div className="container">
              <div className="navbar">
                <img src={logo} alt="Logo" />
                <ul>
                  <li>Reviews</li>
                  <li className='list'>Learn</li>
                </ul>
              </div>
            </div>
        </nav>
    </>
  )
}

export default Header