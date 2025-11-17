import React from 'react'
import HeaderImg from '../assets/img/img-not.png'
import { FaArrowRight, FaCrown } from "react-icons/fa";
import { Link } from 'react-router-dom';
import Pixelgrade from './Pixelgrade'
import Stats from './Stats';
import Setup from './Setup';


export default function Header() {
    return (
        <div className=''>
            {/* Hero Section */}
            <div className='h-auto md:h-[37.5rem] flex items-center'>
                <div className='container mx-auto max-w-[1320px] p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center relative'>
                    <div>
                        <span
                            className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full px-4 py-2 mb-6 font-semibold"
                            data-aos="fade-down"
                            data-aos-duration="1200"
                        >
                            <FaCrown className='text-sm' /> Welcome to our new update!
                        </span>

                        <h1 className='text-3xl sm:text-4xl md:text-[4rem] leading[-1] font-extrabold break-words'>
                            Authentication made for <br /> <span className='text-blue-500'>everyone!</span>
                        </h1>

                        <p className="mt-5 max-w-md text-gray-500">
                            Secure, scalable, and game-changing authentication for your applications. Get started in minutes with our powerful APIs and SDKs.
                        </p>

                        <Link
                            to="/login"
                            className='inline-flex justify-center items-center gap-2 py-3 px-7 mt-10 min-w-[150px] bg-[#1B2C96] hover:bg-[#243BDA] drop-shadow-[0_0_2px_#1B2C96] text-white rounded-xl font-semibold transition-all duration-300'
                        >
                            Start for free <FaArrowRight className='text-sm' />
                        </Link>
                    </div>

                    <img
                        className='mx-auto mt-10 md:mt-0 h-auto rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] transform group-hover:scale-105 transition duration-500 ease-out'
                        src={HeaderImg}
                        alt=""
                    />
                </div>
            </div>

            <Pixelgrade />
            <Stats />
            <Setup />
        </div>
    )
}
