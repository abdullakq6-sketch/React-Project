import React from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
function Home() {
  return (
    <div>
      <Navbar />
      Home

      <Link to={"/product"}>
        <button>
          Show All Products
        </button>
      </Link>
    </div>
  )
}

export default Home
