import React from 'react'
import brand1 from './images/brand1.svg'
import brand2 from './images/brand2.svg'
import brand3 from './images/brand3.svg'
import brand4 from './images/brand4.svg'
import brand5 from './images/brand5.svg'
import { useState, useEffect } from "react";

const brands = [
  {
    id: 1,
    name: "Choice Home Warranty",
    logo: {brand1}, 
    features: ["More than 8M customer claims", "Covered more than 2.4M homes", "Handled more than 8M service requests", "15,000+ local pre-screened technicians"],
    score: "9.8",
    label: "Outstanding",
    reviews: "55,214",
    phone: "(844) 909-0095",
  },
  {
    id: 2,
    name: "Select Home Warranty",
    logo: {brand2},
    features: ["Limited Time Sale: Up to 40% Off","Replacement with file and claim 24/7", "A+ Accredited Business"],
    score: "9.2",
    label: "Excellent",
    reviews: "38,392",
    phone: "(855) 626-4563"
  },
  {
    id: 3,
    name: "Home Warranty of America",
    logo: {brand3},
    features: ["$150 off + 1 month free", "Trusted for over 25 years", "30 day Money-Back guarantee"],
    score: "8.9",
    label: "Excellent",
    reviews: "33,965",
    phone: "(888) 616-9919"
  },
  {
    id: 4,
    name: "First American Home Warranty",
    logo: {brand4},
    features: ["Unlimited service calls", "Affordable Plan Options", "$200 Off with Promo code: FA200"],
    score: "8.6",
    label: "Very Good",
    reviews: "31,566",
    phone: "(877) 704-1491"
  },
  {
    id: 5,
    name: "Home Service Club",
    logo: {brand5},
    features: ["$75 off + 1 month free", "Plans start at $1 a day", "No inspection required before purchase"],
    score: "8.5",
    label: "Good",
    reviews: "30,221",
    phone: "(800) 886-6204"
  }
];

function BrandCards() {
  const [gclid, setGclid] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const value = params.get("gclid"); 
    if (value) setGclid(value);       
  }, []);

  return (
    <div className="brands">
      <div className="container">
        <div className='brand'>
        {brands.map((item) => (
        <div key={item.id} className="cards">
          <div className="numbers">{item.id}</div>

          <div className="logos">
             <img src={item.logo} alt={item.name} />
          </div>

          <div className="info">
            <h3>{item.name}</h3>
            <ul>
              {item.features.map((el, i) => <li key={i}><i class="bi bi-check2"></i>{el}</li>)}
            </ul>
          </div>

          <div className="rating">
            <div className="circle">
              <span className="label">{item.label}</span>
              <span className="score">{item.score}</span>
            </div>
            <i class="bi bi-star-fill"></i>
            <i class="bi bi-star-fill"></i>
            <i class="bi bi-star-fill"></i>
            <i class="bi bi-star-fill"></i>
            <i class="bi bi-star-fill"></i>
            <div className="review">Reviews ({item.reviews})</div>
          </div>

          <div className="view">
            <button className="btn">VIEW PLAN</button>
            <span className="phone-num"><i class="bi bi-telephone-fill"></i> {item.phone}</span>
          </div>
        </div>
      ))}
      <div className="choice">
        <img src={brand1} alt="Choice" />
        <div className='center'>
          <p className="title">Mega Sale:</p>
          <p className="text">$75 Off + 1 Month free</p>
        </div>
        <button className="visit-btn">
          <a href={brands.url + gclid} target="_blank" rel="noopener noreferrer">Visit Site</a>
        </button>
      </div>
        </div>
      </div>
    </div>
  )
}

export default BrandCards
