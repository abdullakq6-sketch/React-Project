import React from 'react'
import { useParams } from "react-router";
import ProductData from '../utills/product';

function ProductDetail() {
  const { title } = useParams();  //hooks
  console.log("id", title)

  const prodct = ProductData.find((item) => item.title === title)
  console.log("product=>", prodct)

  return (
    <div>
      <h1>Product detailed page</h1>
      <h1>{prodct.title}</h1>
      <h1>{prodct.price}</h1>
      <img src={prodct.image} alt="" />
    </div>
  )
}

export default ProductDetail
