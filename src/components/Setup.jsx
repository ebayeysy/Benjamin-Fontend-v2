import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import SetupImg from '../assets/img/img-not.png'
import SetupImg1 from '../assets/img/img-not.png'
import SetupImg2 from '../assets/img/img-not.png'

export default function Setup() {
    return (
        <div className='h-auto py-20 flex flex-col items-center text-center'>
            <div className='container mx-auto max-w-[1320px] px-5 md:px-10'>

                <span className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full px-4 py-2 mb-6 font-semibold">
                    Simple Setup
                </span>

                <h3 className='mt-5 md:mt-0 text-[3.0rem] font-extrabold mb-10'>Get Started in 3 Steps.</h3>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>

                    <a
                        href="#"
                        style={{ willChange: 'transform' }}
                        className="p-6 transition-transform duration-300 text-left "
                    >
                        <img
                            src={SetupImg}
                            alt="Step 1"
                            loading="lazy"
                            className="w-full h-48 object-cover rounded-xl mb-5"
                        />
                        <h5 className="mb-2 font-semibold text-white">1. Register an Account</h5>
                        <p className="max-w-md text-gray-500">
                            Create your account and access your dashboard instantly with secure login authentication.
                        </p>
                    </a>

                    <a
                        href="#"
                        style={{ willChange: 'transform' }}
                        className="p-6 transition-transform duration-300 text-left"
                    >
                        <img
                            src={SetupImg1}
                            alt="Step 1"
                            loading="lazy"
                            className="w-full h-48 object-cover rounded-xl mb-5"
                        />
                        <h5 className="mb-2 font-semibold text-white">Step 2 — Integrate</h5>
                        <p className="max-w-md text-gray-500">
                            Use our easy-to-follow API documentation to connect your app within minutes.
                        </p>
                    </a>

                    <a
                        href="#"
                        style={{ willChange: 'transform' }}
                        className="p-6 duration-300 text-left"
                    >
                        <img
                            src={SetupImg2}
                            alt="Step 1"
                            loading="lazy"
                            className="w-full h-48 object-cover rounded-xl mb-5"
                        />
                        <h5 className="mb-2 font-semibold text-white">Step 3 — Launch</h5>
                        <p className="max-w-md text-gray-500">
                            Deploy your application confidently and manage users through your dashboard.
                        </p>
                    </a>
                </div>
            </div>
        </div>
    )
}
