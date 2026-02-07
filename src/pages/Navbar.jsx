import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className='h-[7vh] bg-blue-600 text-[4vh] text-white flex items-center'>
        <div className="pl-[10vw] pr-[38vw] font-bold">Expense Track</div>
        <div className="h-[6vh] bg-white min-w-[35vw] text-blue-600 pl-[5vw] font-bold space-x-[7vw] text-[3vh] flex items-center rounded-4xl">
            <Link to={'/'}>Home</Link>
            <Link to={'/expendure'}>AddExpendure</Link>
        </div>
    </div>
  )
}
