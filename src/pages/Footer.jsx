import React from 'react'

export default function Footer() {
  return (
    <div className='bg-gray-100 text-gray-600 h-[10vh] border border-t border-gray-400 flex justify-center items-center'>© {new Date().getFullYear()} ExpenseTrack</div>
  )
}
