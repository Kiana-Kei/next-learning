import Image from 'next/image'
import React from 'react'

function Product() {
  return (
    <div className='w-full h-[780px]'>
      <div className='w-full h-[170px] text-white text-7xl pt-30 pl-30'>
        <p className=''>Discover Your Taste</p>
      </div>
      <div className='w-full h-[530px]'>
        <div className='w-[1435px] h-[370px] bg-orange-500 items-center ml-10 mt-20 flex justify-center space-x-2 rounded-full'>
          <div className='w-[350px] h-[350px] bg-black rounded-full'>
            <Image src={'/sushi 1.png'} width={350} height={350} className='rounded-full' ></Image>
          </div>
          <div className='w-[350px] h-[350px] bg-black rounded-full'></div>
          <div className='w-[350px] h-[350px] bg-black rounded-full'></div>
          <div className='w-[350px] h-[350px] bg-black rounded-full'></div>
        </div>
      </div>
    </div>
  )
}

export default Product
