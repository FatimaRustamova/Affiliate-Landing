import React from 'react'
import logo from './images/logo2.svg'

function Footer() {
  return (
    <div className='footer'>
      <div className="container">
        <div className="foot">
          <div className='left'>
            <img src={logo} alt="Logo" />
          </div>
          <div className="right">
            <ul className='ul'>
                <li>Home</li>
                <li>Reviews</li>
                <li>Learn</li>
                <li>Terms of Use</li>
                <li>Privacy Policy</li>
                <li>Advertiser Disclosure</li>
                <li>Contact Us</li>
              </ul>
            <p>New Jersey Residents: The product being offered is a service contract and is separate and distinct from any product or service warranty which may be provided by the home builder or manufacturer.</p>
            <h2>Copyright © 2026 Tophomewarrantyservices. All Rights Reserved.</h2>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer