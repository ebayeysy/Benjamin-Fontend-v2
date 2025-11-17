import React from 'react'
import { FaUsers, FaBuilding, FaCalendarAlt, FaUniversity, FaCrown } from "react-icons/fa"

export default function Stats() {
    return (
        <div className='py-10 px-5 md:px-0'>
            <div className='container mx-auto max-w-[1320px] p-5 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10'>
                <div className='text-center md:text-left'>
                    <span
                        className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full px-4 py-2 mb-6 font-semibold"
                        data-aos="fade-down"
                        data-aos-duration="1200"
                    >
                        <FaCrown className='text-sm' />Analytics
                    </span>

                    <h3 className='mt-5 md:mt-0 text-[2.25rem] font-extrabold'>
                        Numbers don't lie.
                    </h3>
                    <p className='mt-5 max-w-md text-gray-400 mx-auto md:mx-0'>
                        There's no question as to why we are the best choice for your business and one of the most used Authentication services.
                    </p>
                </div>

                <div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                        {/** Stat Item 1 **/}
                        <div className='flex items-center p-4'>
                            <div className='bg-[#3A59D1]/40 p-4 rounded-lg flex items-center justify-center min-w-[60px] min-h-[60px]'>
                                <FaUsers className='text-[#617DF2] text-3xl' />
                            </div>
                            <div className='ml-4'>
                                <h4 className='text-[1.5rem] font-bold text-white'>4,454,524</h4>
                                <p className='text-gray-400'>Members</p>
                            </div>
                        </div>

                        {/** Stat Item 2 **/}
                        <div className='flex items-center p-4'>
                            <div className='bg-[#EFBF04]/40 p-4 rounded-lg flex items-center justify-center min-w-[60px] min-h-[60px]'>
                                <FaBuilding className='text-[#FAD541] text-3xl' />
                            </div>
                            <div className='ml-4'>
                                <h4 className='text-[1.5rem] font-bold text-white'>445,524</h4>
                                <p className='text-gray-400'>Clubs</p>
                            </div>
                        </div>

                        {/** Stat Item 3 **/}
                        <div className='flex items-center p-4'>
                            <div className='bg-[#03346E]/40 p-4 rounded-lg flex items-center justify-center min-w-[60px] min-h-[60px]'>
                                <FaCalendarAlt className='text-[#6EACDA] text-3xl' />
                            </div>
                            <div className='ml-4'>
                                <h4 className='text-[1.5rem] font-bold text-white'>985,524</h4>
                                <p className='text-gray-400'>Bookings</p>
                            </div>
                        </div>

                        {/** Stat Item 4 **/}
                        <div className='flex items-center p-4'>
                            <div className='bg-[#016B61]/40 p-4 rounded-lg flex items-center justify-center min-w-[60px] min-h-[60px]'>
                                <FaUniversity className='text-[#3FD9C9] text-3xl' />
                            </div>
                            <div className='ml-4'>
                                <h4 className='text-[1.5rem] font-bold text-white'>1,985,524</h4>
                                <p className='text-gray-400'>Banking</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
