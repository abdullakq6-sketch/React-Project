import React from 'react'
import { useNavigate } from 'react-router-dom'

function Checkout() {
    const navigate = useNavigate()
  return (
    <div>
      Checkout
      <button onClick={()=>navigate('/Signup')}>
                Back to Signup
            </button>
    </div>
  )
}

export default Checkout
