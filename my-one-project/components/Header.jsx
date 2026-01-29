import Link from 'next/link'
import React from 'react'

function Header() {
  return (
    <header className='w-full h-[80px] flex'>
      <div className='w-1/3 h-full flex items-center'>
        <p className='text-2xl font-bold text-[#FFFFFF] ml-8'>Savorelle</p>
      </div>
      <div className='w-1/3 h-full flex items-center justify-center space-x-8 text-slate-100'>
        <Link href={"#"} className=' hover:text-slate-300'>Home</Link>
        <Link href={"#"} className=' hover:text-slate-300'>Menu</Link>
        <Link href={"#"} className=' hover:text-slate-300'>About Us</Link>
        <Link href={"#"} className=' hover:text-slate-300'>Gallery</Link>
        <Link href={"#"} className=' hover:text-slate-300'>Contact</Link>
      </div>
      <div className='w-1/3 h-full flex items-center' dir='rtl'>
        <button className="w-[150px] h-3/5 flex items-center gap-4 bg-orange-500 px-2 py-1 rounded-full text-white font-medium mr-8">
          

          <span className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="white"
              className="w-4 h-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 17L17 7M7 7h10v10"
              />
            </svg>
          </span>
          <span>Order now</span>
        </button>
      </div>


    </header>
  )
}

export default Header
