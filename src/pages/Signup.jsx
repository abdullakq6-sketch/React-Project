import React from 'react'
import { useNavigate } from 'react-router-dom'

function Signup() {

    const navigate = useNavigate()

    return (
        <div>
            Signup

            <button onClick={()=>navigate('/checkout')}>
                checkout
            </button>
        </div>
    )
}

export default Signup
