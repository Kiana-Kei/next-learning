import React from 'react'
import Header from './Header'
import Image from 'next/image'
import Product from './Product'

function Hero() {
    return (
        <div className='w-full h-full' style={{ backgroundImage: "url('/background1.jpg')", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "fixed" }}>
            <Header />
            <div className='w-full h-full flex'>
                <div className='w-1/2 h-full flex items-center justify-center'>
                    <div className='h-[500px] space-y-3 pt-20'>
                        <p className='text-7xl font-bold text-white'>Savor Every</p>
                        <p className='text-7xl font-bold text-white'>Moment with</p>
                        <p className='text-7xl font-bold text-orange-500'>Every Bite</p>
                        <p className='text-slate-300 mt-5'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. <br />Autem suscipit,
                            qui recusandae delectus.</p>
                        <button className="w-[190px] h-[45px] flex items-center gap-4 bg-orange-500 px-2 py-1 rounded-full text-white font-medium mr-8 text-sm mt-5">

                            <span>Reserve Your Table</span>
                            <span className="w-8 h-8 bg-black rounded-full flex items-center justify-center px-1">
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

                        </button>

                    </div>
                </div>
                <div className='w-1/2 h-full items-center mr-60'>
                    <Image src={'/image.png'} width={800} height={800}></Image>
                </div>
            </div>
            <Product />
        </div>
    )
}

export default Hero
