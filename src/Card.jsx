
import React from "react"
import './Card.css'


function Card({dressName,price,discount,buyNow}) {
 

  return (
    <>
    <div className='card'>
      <div><img src="https://t3.ftcdn.net/jpg/03/15/75/82/360_F_315758281_U5p4Kh4DzCUv1d1hg5hAeNONXrb8BYOV.jpg"height={200} width={200}/></div>
      <div className='info'>
        <p>Price: ₹{price}</p>
        <h2>{dressName}</h2>
        <h3>{discount} off</h3>
        <h4>{buyNow ? "Buy Now": "Out of stock"}</h4>
      </div>
    </div>
     
    </>
  )
}

export default Card
