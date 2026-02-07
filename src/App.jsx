import { useState } from 'react'
import Navbar from './pages/Navbar'
import Footer from './pages/Footer'

function App({page}) {

  return (
    <div className=''>
      <Navbar/>
      {page}
      <Footer />
    </div>
  )
}

export default App
