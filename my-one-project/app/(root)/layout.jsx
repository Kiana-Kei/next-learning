import React from 'react'
import Header from '../../components/Header'

function RootLayout({children}) {
  return (
    <div className='w-full h-screen bg-[public/background1.jpg]'>
      {children}
      
    </div>
  )
}

export default RootLayout