import React from 'react'
import img01 from '../assets/img/img-not.png'
import { FaArrowRight, FaDisease } from "react-icons/fa";

export default function Pixelgrade() {
  return (
    <div className='py-10'>
      <div className='container mx-auto max-w-[1320px] p-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center relative'>
        <img className='mx-auto mt-10 md:mt-0 h-auto rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] transform group-hover:scale-105 transition duration-500 ease-out' src={img01} alt="" />
        <div className='text-center md:text-left'>
          <span
            className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full px-4 py-2 mb-6 font-semibold"
            data-aos="fade-down"
            data-aos-duration="1200">
            <FaDisease className='text-sm' /> Access Anywhere
          </span>
          <h3 className='mt-5 text-[2.25rem] font-extrabold'>
            Control Apps from Anywhere.
          </h3>
          <p className='my-5 text-gray-500'>
            Manage your applications remotely with our powerful Seller API. Update licenses, ban users, modify subscriptions, and monitor usage from anywhere in the world with full administrative control.
          </p>
          <a className='inline-flex justify-center md:justify-start items-center gap-2 py-3 px-7 mt-5 min-w-[150px] bg-[#1B2C96] hover:bg-[#243BDA] drop-shadow-[0_0_2px_#1B2C96] text-white rounded-xl font-semibold transition-all duration-300' href="">
            Learn More <FaArrowRight className='text-sm' />
          </a>
        </div>
      </div>
    </div>

  )
}
