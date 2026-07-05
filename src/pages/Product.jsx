import React from 'react'
import ProductData from '../utills/product'
import ProductCard from '../components/ProductCard'
import { Link } from 'react-router-dom'

function Product() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px' }}>
      <Link to={'/'}>
        <button>
          Go To Home
        </button>
      </Link>
      {
        ProductData.map((item) => {
          return (
            <div key={item.id} >
              <Link to={`/product/${item.title}`}>
                <ProductCard product={item} />
              </Link>
            </div>
          )
        })
      }
    </div>
  )
}

export default Product